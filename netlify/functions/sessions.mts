import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { isAdminRequest, isValidId } from "../lib/auth.ts";
import { parseEmbedUrl } from "../lib/embed.ts";
import {
  MEDIA_STORE_NAME,
  SESSIONS_STORE_NAME,
  type SessionRecord,
} from "../lib/types.ts";

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function generateId(): string {
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  return `set-${Date.now().toString(36)}-${rand}`;
}

export default async (req: Request, context: Context) => {
  const sessionsStore = getStore({
    name: SESSIONS_STORE_NAME,
    consistency: "strong",
  });

  if (req.method === "GET") {
    try {
      const { blobs } = await sessionsStore.list({ prefix: "session:" });
      const records = await Promise.all(
        blobs.map(async (b) => {
          const rec = await sessionsStore.get(b.key, {
            type: "json",
            consistency: "strong",
          });
          return rec as SessionRecord | null;
        })
      );

      const sessions = records
        .filter((r): r is SessionRecord => Boolean(r && r.id && r.title))
        .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));

      return Response.json(
        { sessions },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      console.error("Failed to list sessions:", err);
      return Response.json(
        { error: "Failed to load sessions from storage." },
        { status: 500 }
      );
    }
  }

  // Write operations require admin authentication
  const authed = await isAdminRequest(req, context);
  if (!authed) {
    return Response.json(
      { error: "Unauthorized. Unlock Studio Admin first." },
      { status: 401 }
    );
  }

  if (req.method === "POST") {
    let payload: Record<string, unknown>;
    try {
      payload = (await req.json()) as Record<string, unknown>;
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const title = sanitizeString(payload.title, 120);
    if (!title) {
      return Response.json({ error: "Session title is required." }, { status: 400 });
    }

    const sourceType = payload.sourceType === "embed" ? "embed" : "upload";
    const providedId = sanitizeString(payload.id, 64);
    const id = providedId && isValidId(providedId) ? providedId : generateId();

    const genre = sanitizeString(payload.genre, 60) || "Hypnotic Techno";
    const subtitle = sanitizeString(payload.subtitle, 140) || undefined;
    const venue = sanitizeString(payload.venue, 100) || undefined;
    const description = sanitizeString(payload.description, 1000) || undefined;
    const recordedAt =
      sanitizeString(payload.recordedAt, 20) ||
      new Date().toISOString().slice(0, 10);
    const durationLabel = sanitizeString(payload.durationLabel, 24) || undefined;

    const rawBpm = Number(payload.bpm);
    const bpm =
      Number.isFinite(rawBpm) && rawBpm >= 60 && rawBpm <= 220
        ? Math.round(rawBpm)
        : null;

    const rawDurationSec = Number(payload.durationSeconds);
    const durationSeconds =
      Number.isFinite(rawDurationSec) && rawDurationSec > 0
        ? Math.round(rawDurationSec)
        : null;

    const tracklist = Array.isArray(payload.tracklist)
      ? payload.tracklist
          .map((line) => sanitizeString(line, 160))
          .filter(Boolean)
          .slice(0, 60)
      : undefined;

    const hasCover = Boolean(payload.hasCover);
    const featured = Boolean(payload.featured);

    const rawBuyUrl = sanitizeString(payload.buyUrl, 400);
    let buyUrl: string | undefined;
    if (rawBuyUrl) {
      try {
        const parsedBuy = new URL(rawBuyUrl);
        if (parsedBuy.protocol === "https:" || parsedBuy.protocol === "http:") {
          buyUrl = parsedBuy.toString();
        }
      } catch {
        // ignore invalid optional buyUrl
      }
    }
    const priceLabel = sanitizeString(payload.priceLabel, 24) || undefined;

    const record: SessionRecord = {
      id,
      title,
      subtitle,
      genre,
      bpm,
      durationLabel,
      durationSeconds,
      recordedAt,
      venue,
      description,
      tracklist: tracklist && tracklist.length > 0 ? tracklist : undefined,
      sourceType,
      hasCover,
      coverUrl: hasCover ? `/api/cover/${id}` : undefined,
      buyUrl,
      priceLabel,
      featured,
      createdAt: new Date().toISOString(),
    };

    if (sourceType === "embed") {
      const embedUrl = sanitizeString(payload.embedUrl, 500);
      const parsed = parseEmbedUrl(embedUrl);
      if (!parsed) {
        return Response.json(
          { error: "Please provide a valid https:// SoundCloud, Mixcloud, or YouTube URL." },
          { status: 400 }
        );
      }
      record.embedUrl = parsed.normalizedUrl;
      record.embedProvider = parsed.provider;
      record.embedSrc = parsed.embedSrc;
    } else {
      const totalSize = Number(payload.totalSize);
      const chunkSize = Number(payload.chunkSize);
      const chunkCount = Number(payload.chunkCount);
      const mimeType = sanitizeString(payload.mimeType, 80) || "audio/mpeg";

      if (
        !Number.isFinite(totalSize) ||
        totalSize <= 0 ||
        !Number.isFinite(chunkSize) ||
        chunkSize <= 0 ||
        !Number.isFinite(chunkCount) ||
        chunkCount <= 0
      ) {
        return Response.json(
          { error: "Invalid uploaded audio metadata." },
          { status: 400 }
        );
      }

      const mediaStore = getStore(MEDIA_STORE_NAME);
      const firstChunkMeta = await mediaStore.getMetadata(`audio:${id}:chunk-0`);
      if (firstChunkMeta === null) {
        return Response.json(
          { error: "Uploaded audio chunks not found. Please retry upload." },
          { status: 400 }
        );
      }

      record.mimeType = mimeType;
      record.totalSize = Math.round(totalSize);
      record.chunkSize = Math.round(chunkSize);
      record.chunkCount = Math.round(chunkCount);
      record.audioUrl = `/api/audio/${id}`;
    }

    await sessionsStore.setJSON(`session:${id}`, record);
    return Response.json(
      { session: record },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (req.method === "DELETE") {
    const id = context.params.id;
    if (!id || !isValidId(id)) {
      return Response.json({ error: "Invalid session id." }, { status: 400 });
    }

    await sessionsStore.delete(`session:${id}`);

    // Clean up associated audio chunks and cover image
    const mediaStore = getStore(MEDIA_STORE_NAME);
    const { blobs } = await mediaStore.list({ prefix: `audio:${id}:` });
    await Promise.all([
      ...blobs.map((b) => mediaStore.delete(b.key)),
      mediaStore.delete(`cover:${id}`),
    ]);

    return Response.json(
      { deleted: true, id },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return new Response("Method Not Allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/sessions", "/api/sessions/:id"],
  method: ["GET", "POST", "DELETE"],
};

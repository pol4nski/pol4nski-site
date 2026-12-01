import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { isValidId } from "../lib/auth.ts";
import {
  MEDIA_STORE_NAME,
  SESSIONS_STORE_NAME,
  STREAM_WINDOW_BYTES,
  type SessionRecord,
} from "../lib/types.ts";

function parseRangeHeader(
  rangeHeader: string | null,
  totalSize: number
): { start: number; end: number; isRangeRequest: boolean } | "invalid" {
  if (!rangeHeader) {
    const end = Math.min(totalSize - 1, STREAM_WINDOW_BYTES - 1);
    return { start: 0, end, isRangeRequest: false };
  }

  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) return "invalid";

  const [, rawStart, rawEnd] = match;
  let start: number;
  let end: number;

  if (rawStart === "" && rawEnd === "") {
    return "invalid";
  } else if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return "invalid";
    start = Math.max(0, totalSize - suffix);
    end = totalSize - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? totalSize - 1 : Number(rawEnd);
  }

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    start >= totalSize ||
    end < start
  ) {
    return "invalid";
  }

  // Cap each window to STREAM_WINDOW_BYTES so every response stays safely under Netlify limits
  const clampedEnd = Math.min(end, totalSize - 1, start + STREAM_WINDOW_BYTES - 1);
  return { start, end: clampedEnd, isRangeRequest: true };
}

export default async (req: Request, context: Context) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const { id } = context.params;
  if (!id || !isValidId(id)) {
    return new Response("Not Found", { status: 404 });
  }

  const pathname = new URL(req.url).pathname;
  const mediaStore = getStore(MEDIA_STORE_NAME);

  // Serve session cover image
  if (pathname.startsWith("/api/cover/")) {
    const entry = await mediaStore.getWithMetadata(`cover:${id}`, {
      type: "arrayBuffer",
    });
    if (entry === null) {
      return new Response("Cover not found", { status: 404 });
    }
    const contentType =
      typeof entry.metadata?.contentType === "string"
        ? entry.metadata.contentType
        : "image/jpeg";

    return new Response(entry.data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  // Serve chunked audio with HTTP 206 Partial Content Range support
  const sessionsStore = getStore({
    name: SESSIONS_STORE_NAME,
    consistency: "strong",
  });
  const session = (await sessionsStore.get(`session:${id}`, {
    type: "json",
    consistency: "strong",
  })) as SessionRecord | null;

  if (
    !session ||
    session.sourceType !== "upload" ||
    !session.totalSize ||
    !session.chunkSize
  ) {
    return new Response("Audio session not found", { status: 404 });
  }

  const totalSize = session.totalSize;
  const chunkSize = session.chunkSize;
  const mimeType = session.mimeType || "audio/mpeg";

  if (req.method === "HEAD") {
    return new Response(null, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Length": String(totalSize),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  const parsedRange = parseRangeHeader(req.headers.get("range"), totalSize);
  if (parsedRange === "invalid") {
    return new Response("Range Not Satisfiable", {
      status: 416,
      headers: { "Content-Range": `bytes */${totalSize}` },
    });
  }

  const { start, end, isRangeRequest } = parsedRange;
  const firstChunk = Math.floor(start / chunkSize);
  const lastChunk = Math.floor(end / chunkSize);

  const chunkIndices: number[] = [];
  for (let i = firstChunk; i <= lastChunk; i++) {
    chunkIndices.push(i);
  }

  const buffers = await Promise.all(
    chunkIndices.map((idx) =>
      mediaStore.get(`audio:${id}:chunk-${idx}`, { type: "arrayBuffer" })
    )
  );

  if (buffers.some((buf) => buf === null)) {
    return new Response("Audio chunk missing", { status: 500 });
  }

  const sliceLength = end - start + 1;
  const output = new Uint8Array(sliceLength);
  let writeOffset = 0;

  for (let i = 0; i < chunkIndices.length; i++) {
    const chunkIdx = chunkIndices[i];
    const chunkStartGlobal = chunkIdx * chunkSize;
    const chunkBytes = new Uint8Array(buffers[i] as ArrayBuffer);
    const chunkEndGlobal = chunkStartGlobal + chunkBytes.byteLength - 1;

    const copyFrom = Math.max(start, chunkStartGlobal) - chunkStartGlobal;
    const copyTo = Math.min(end, chunkEndGlobal) - chunkStartGlobal;
    const sub = chunkBytes.subarray(copyFrom, copyTo + 1);

    output.set(sub, writeOffset);
    writeOffset += sub.byteLength;
  }

  const isPartial = isRangeRequest || sliceLength < totalSize;
  const headers: Record<string, string> = {
    "Content-Type": mimeType,
    "Accept-Ranges": "bytes",
    "Content-Length": String(sliceLength),
    "Cache-Control": "public, max-age=86400",
  };
  if (isPartial) {
    headers["Content-Range"] = `bytes ${start}-${end}/${totalSize}`;
  }

  return new Response(output, {
    status: isPartial ? 206 : 200,
    headers,
  });
};

export const config: Config = {
  path: ["/api/audio/:id", "/api/cover/:id"],
};

import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { isAdminRequest, isValidId } from "../lib/auth.ts";
import { MEDIA_STORE_NAME } from "../lib/types.ts";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_COVER_BYTES = 2 * 1024 * 1024; // 2 MB

export default async (req: Request, context: Context) => {
  const authed = await isAdminRequest(req, context);
  if (!authed) {
    return Response.json(
      { error: "Unauthorized. Unlock Studio Admin first." },
      { status: 401 }
    );
  }

  const { id } = context.params;
  if (!id || !isValidId(id)) {
    return Response.json({ error: "Invalid session id." }, { status: 400 });
  }

  const rawType = (req.headers.get("content-type") || "image/jpeg")
    .split(";")[0]
    .trim()
    .toLowerCase();
  const contentType = ALLOWED_IMAGE_TYPES.has(rawType) ? rawType : "image/jpeg";

  const buffer = await req.arrayBuffer();
  if (buffer.byteLength === 0 || buffer.byteLength > MAX_COVER_BYTES) {
    return Response.json(
      { error: "Cover image must be between 1 byte and 2 MB." },
      { status: 400 }
    );
  }

  const mediaStore = getStore(MEDIA_STORE_NAME);
  await mediaStore.set(`cover:${id}`, buffer, {
    metadata: { contentType },
  });

  return Response.json(
    { ok: true, id, coverUrl: `/api/cover/${id}` },
    { headers: { "Cache-Control": "no-store" } }
  );
};

export const config: Config = {
  path: "/api/upload/:id/cover",
  method: ["PUT", "POST"],
};

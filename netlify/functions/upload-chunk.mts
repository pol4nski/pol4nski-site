import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { isAdminRequest, isValidId } from "../lib/auth.ts";
import { MAX_CHUNK_BYTES, MEDIA_STORE_NAME } from "../lib/types.ts";

export default async (req: Request, context: Context) => {
  const authed = await isAdminRequest(req, context);
  if (!authed) {
    return Response.json(
      { error: "Unauthorized. Unlock Studio Admin first." },
      { status: 401 }
    );
  }

  const { id, index } = context.params;
  if (!id || !isValidId(id)) {
    return Response.json({ error: "Invalid upload id." }, { status: 400 });
  }

  const chunkIndex = Number(index);
  if (!Number.isInteger(chunkIndex) || chunkIndex < 0 || chunkIndex > 500) {
    return Response.json({ error: "Invalid chunk index." }, { status: 400 });
  }

  const buffer = await req.arrayBuffer();
  if (buffer.byteLength === 0) {
    return Response.json({ error: "Empty chunk payload." }, { status: 400 });
  }
  if (buffer.byteLength > MAX_CHUNK_BYTES) {
    return Response.json(
      { error: `Chunk exceeds max size of ${MAX_CHUNK_BYTES} bytes.` },
      { status: 413 }
    );
  }

  const mediaStore = getStore(MEDIA_STORE_NAME);
  await mediaStore.set(`audio:${id}:chunk-${chunkIndex}`, buffer, {
    metadata: {
      bytes: buffer.byteLength,
      index: chunkIndex,
    },
  });

  return Response.json(
    { ok: true, id, index: chunkIndex, bytes: buffer.byteLength },
    { headers: { "Cache-Control": "no-store" } }
  );
};

export const config: Config = {
  path: "/api/upload/:id/chunk/:index",
  method: ["PUT", "POST"],
};

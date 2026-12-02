export type SessionSourceType = "upload" | "embed";

export type EmbedProvider = "soundcloud" | "mixcloud" | "youtube" | "external";

export interface SessionRecord {
  id: string;
  title: string;
  subtitle?: string;
  genre: string;
  bpm?: number | null;
  durationLabel?: string;
  durationSeconds?: number | null;
  recordedAt: string;
  venue?: string;
  description?: string;
  tracklist?: string[];
  sourceType: SessionSourceType;
  // Direct Netlify Blobs upload metadata
  mimeType?: string;
  totalSize?: number;
  chunkSize?: number;
  chunkCount?: number;
  audioUrl?: string;
  // External embed metadata
  embedUrl?: string;
  embedProvider?: EmbedProvider;
  embedSrc?: string;
  // Artwork & purchase link
  hasCover?: boolean;
  coverUrl?: string;
  buyUrl?: string;
  priceLabel?: string;
  featured?: boolean;
  createdAt: string;
}

export const SESSIONS_STORE_NAME = "pol4nski-sessions";
export const MEDIA_STORE_NAME = "pol4nski-media";
export const MAX_CHUNK_BYTES = 3_500_000; // Safe margin under Netlify's 4.5 MB effective binary limit
export const STREAM_WINDOW_BYTES = 2 * 1024 * 1024; // 2 MB per 206 Partial Content range response

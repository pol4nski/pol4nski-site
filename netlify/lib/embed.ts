import type { EmbedProvider } from "./types.ts";

export interface ParsedEmbed {
  provider: EmbedProvider;
  embedSrc?: string;
  normalizedUrl: string;
}

export function parseEmbedUrl(rawUrl: string): ParsedEmbed | null {
  let url: URL;
  try {
    url = new URL(rawUrl.trim());
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");

  if (host === "soundcloud.com" || host === "m.soundcloud.com" || host === "on.soundcloud.com") {
    const normalizedUrl = url.toString();
    const embedSrc =
      `https://w.soundcloud.com/player/?url=${encodeURIComponent(normalizedUrl)}` +
      `&color=%23c8ff00&auto_play=false&hide_related=true&show_comments=false` +
      `&show_user=true&show_reposts=false&show_teaser=false&visual=true`;
    return { provider: "soundcloud", embedSrc, normalizedUrl };
  }

  if (host === "mixcloud.com") {
    const feedPath = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
    const embedSrc = `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=${encodeURIComponent(feedPath)}`;
    return { provider: "mixcloud", embedSrc, normalizedUrl: url.toString() };
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
    let videoId = "";
    if (host === "youtu.be") {
      videoId = url.pathname.slice(1).split("/")[0] || "";
    } else if (url.pathname.startsWith("/watch")) {
      videoId = url.searchParams.get("v") || "";
    } else if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/live/")) {
      videoId = url.pathname.split("/")[2] || "";
    }
    if (/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return {
        provider: "youtube",
        embedSrc: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
        normalizedUrl: url.toString(),
      };
    }
  }

  return { provider: "external", normalizedUrl: url.toString() };
}

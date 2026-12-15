import {
  getPublishedVideos,
  videoUrl,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
} from "../videos/videos";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const entries = getPublishedVideos()
    .map((video) => {
      const loc = escapeXml(videoUrl(video));
      return `  <url>
    <loc>${loc}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(youtubeThumbnailUrl(video.youtubeId))}</video:thumbnail_loc>
      <video:title>${escapeXml(video.youtubeTitle)}</video:title>
      <video:description>${escapeXml(video.tldr)}</video:description>
      <video:player_loc>${escapeXml(youtubeEmbedUrl(video.youtubeId))}</video:player_loc>
      <video:duration>${video.durationSeconds}</video:duration>
      <video:publication_date>${video.publishedAt.slice(0, 10)}</video:publication_date>
    </video:video>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

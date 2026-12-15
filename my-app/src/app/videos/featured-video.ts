/**
 * Small, client-safe facts about the flagship video.
 * Client components import this file so the full video record and transcript
 * never enter the browser bundle.
 */

export const FLAGSHIP_VIDEO_SLUG = "earn-money-clipping-for-creators";
export const FLAGSHIP_VIDEO_PATH = `/videos/${FLAGSHIP_VIDEO_SLUG}`;
export const FLAGSHIP_VIDEO_YOUTUBE_ID = "ix32WLcJBw4";
export const FLAGSHIP_VIDEO_THUMBNAIL = "/video-pages/ix32WLcJBw4-1280x720.jpg";
export const FLAGSHIP_VIDEO_OG_IMAGE = "/video-pages/ix32WLcJBw4-og-1200x630.jpg";
export const FLAGSHIP_VIDEO_H1 = "How to earn money clipping videos for creators";
export const FLAGSHIP_VIDEO_PROOF_LINE = "Watch how we got 202,671 views in 26 days";

/** Window event dispatched by chapter links and handled by the video facade. */
export const VIDEO_SEEK_EVENT = "oncode:video-seek";

export function parseSeekSeconds(raw: string | null): number | null {
  if (!raw) return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return Math.floor(parsed);
}

import { SITE_URL } from "../lib/seo";
import { EARN_MONEY_CLIPPING_FOR_CREATORS } from "./content/earn-money-clipping-for-creators";

export interface VideoChapter {
  startSeconds: number;
  title: string;
  summary: string;
}

export interface VideoFaqItem {
  question: string;
  answer: string;
}

export interface VideoClip {
  name: string;
  startSeconds: number;
  endSeconds: number;
}

export interface VideoRecord {
  youtubeId: string;
  slug: string;
  status: "draft" | "published";
  /** Exact YouTube title. Becomes VideoObject.name and stays matching YouTube. */
  youtubeTitle: string;
  /** Clean sentence-case H1 for the on-site page. */
  h1: string;
  metaDescription: string;
  /** Direct answer shown under the H1 and used as VideoObject.description. */
  tldr: string;
  publishedAt: string;
  updatedAt: string;
  durationSeconds: number;
  thumbnail: {
    src: string;
    ogSrc: string;
    alt: string;
  };
  topics: string[];
  chapters: VideoChapter[];
  takeaways: string[];
  faq: VideoFaqItem[];
  clips: VideoClip[];
  transcript: string;
  relatedService: {
    href: string;
    label: string;
  };
  cta: {
    label: string;
    href: string;
  };
}

/**
 * All video records. Only records with status "published" are exposed through
 * pages, sitemaps, the hub, and structured data.
 */
export const VIDEOS: readonly VideoRecord[] = [EARN_MONEY_CLIPPING_FOR_CREATORS];

export function getPublishedVideos(): VideoRecord[] {
  return VIDEOS.filter((video) => video.status === "published").sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getPublishedVideoBySlug(slug: string): VideoRecord | undefined {
  return getPublishedVideos().find((video) => video.slug === slug);
}

export function videoPath(slug: string): string {
  return `/videos/${slug}`;
}

export function videoUrl(video: VideoRecord): string {
  return `${SITE_URL}${videoPath(video.slug)}`;
}

export function youtubeThumbnailUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

export function youtubeEmbedUrl(youtubeId: string): string {
  return `https://www.youtube.com/embed/${youtubeId}`;
}

export function youtubeWatchUrl(youtubeId: string): string {
  return `https://www.youtube.com/watch?v=${youtubeId}`;
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.max(0, Math.floor(totalSeconds % 60));
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatDurationWords(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  if (minutes === 0) return `${seconds} sec`;
  if (seconds === 0) return `${minutes} min`;
  return `${minutes} min ${seconds} sec`;
}

export function formatIsoDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `PT${seconds}S`;
  if (seconds === 0) return `PT${minutes}M`;
  return `PT${minutes}M${seconds}S`;
}

export function formatDisplayDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

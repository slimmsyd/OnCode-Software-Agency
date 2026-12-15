import { sendGAEvent } from "@next/third-parties/google";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

function pagePath(): string {
  if (typeof window === "undefined") return "";
  return window.location.pathname;
}

function emit(event: string, params?: AnalyticsParams) {
  if (typeof window === "undefined") return;
  const payload = { page_path: pagePath(), ...params };
  const cleaned = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined),
  ) as Record<string, string | number | boolean>;
  sendGAEvent("event", event, cleaned);
}

export function trackCtaClick(
  buttonName: string,
  params?: AnalyticsParams,
) {
  emit("cta_click", { button_name: buttonName, ...params });
}

export function trackOutboundClick(
  url: string,
  linkText?: string,
  params?: AnalyticsParams,
) {
  emit("outbound_click", {
    link_url: url,
    link_text: linkText,
    ...params,
  });
}

export function trackFormSubmit(formName: string, params?: AnalyticsParams) {
  emit("form_submit", { form_name: formName, ...params });
}

export function trackNavClick(destination: string, params?: AnalyticsParams) {
  emit("nav_click", { destination, ...params });
}

export function trackVslPlay(videoName: string, params?: AnalyticsParams) {
  emit("vsl_play", { video_name: videoName, ...params });
}

export function trackVslProgress(
  videoName: string,
  percent: number,
  params?: AnalyticsParams,
) {
  emit("vsl_progress", { video_name: videoName, percent, ...params });
}

export function trackVslComplete(videoName: string, params?: AnalyticsParams) {
  emit("vsl_complete", { video_name: videoName, ...params });
}

export function trackVideoPlay(
  videoSlug: string,
  source = "video_page",
  params?: AnalyticsParams,
) {
  emit("video_play", { video_slug: videoSlug, source, ...params });
}

export function trackVideoChapter(
  videoSlug: string,
  seconds: number,
  params?: AnalyticsParams,
) {
  emit("video_chapter_click", {
    video_slug: videoSlug,
    seconds,
    ...params,
  });
}

export function trackVideoTranscript(
  videoSlug: string,
  params?: AnalyticsParams,
) {
  emit("video_transcript_open", { video_slug: videoSlug, ...params });
}
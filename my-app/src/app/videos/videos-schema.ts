import { SITE_URL } from "../lib/seo";
import {
  formatIsoDuration,
  videoUrl,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
  type VideoRecord,
} from "./videos";

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@OncodeAI";
export const SUBSTACK_URL = "https://promptimusprime.substack.com";
export const LINKEDIN_PROFILE_URL =
  "https://www.linkedin.com/in/sydney-sanders-engineer/";
export const X_PROFILE_URL = "https://x.com/OnCodeAgency";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#sydney-sanders`;

export function buildVideoPageSchema(
  video: VideoRecord,
): Record<string, unknown> {
  const pageUrl = videoUrl(video);
  const clips = video.clips.map((clip) => ({
    "@type": "Clip",
    name: clip.name,
    startOffset: clip.startSeconds,
    endOffset: clip.endSeconds,
    url: `${pageUrl}?t=${clip.startSeconds}`,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoObject",
        "@id": `${pageUrl}#video`,
        name: video.youtubeTitle,
        description: video.tldr,
        thumbnailUrl: [youtubeThumbnailUrl(video.youtubeId)],
        uploadDate: video.publishedAt,
        duration: formatIsoDuration(video.durationSeconds),
        embedUrl: youtubeEmbedUrl(video.youtubeId),
        url: pageUrl,
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORGANIZATION_ID },
        transcript: video.transcript,
        ...(clips.length > 0 ? { hasPart: clips } : {}),
        potentialAction: {
          "@type": "SeekToAction",
          target: `${pageUrl}?t={seek_to_second_number}`,
          "startOffset-input": "required name=seek_to_second_number",
        },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Sydney Sanders",
        jobTitle: "Founder, OnCode Software Agency",
        worksFor: { "@id": ORGANIZATION_ID },
        sameAs: [
          YOUTUBE_CHANNEL_URL,
          SUBSTACK_URL,
          LINKEDIN_PROFILE_URL,
          X_PROFILE_URL,
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: video.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Videos",
            item: `${SITE_URL}/videos`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: video.h1,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildVideosHubSchema(
  videos: readonly VideoRecord[],
): Record<string, unknown> {
  const hubUrl = `${SITE_URL}/videos`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "@id": `${hubUrl}#videos`,
        name: "OnCode videos",
        itemListElement: videos.map((video, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: video.h1,
          url: videoUrl(video),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${hubUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Videos",
            item: hubUrl,
          },
        ],
      },
    ],
  };
}

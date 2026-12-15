import { MetadataRoute } from "next";
import { getPublishedVideos, videoPath } from "./videos/videos";
import { WORK_PROJECTS, projectPath } from "./work/projects";

const baseUrl = "https://www.0ncode.com";

/**
 * Recorded content revision date for static routes. Bump this when static page
 * copy changes so lastmod stops tracking the build clock.
 */
const STATIC_LAST_MODIFIED = new Date("2026-12-15T00:00:00.000Z");

/** Public, indexable routes only. Onboarding is blocked in robots.txt. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/creator-distribution`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-automation-consultant`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-automation-local-business`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/email-triage`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...WORK_PROJECTS.map((project) => ({
      url: `${baseUrl}${projectPath(project.key)}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const videoRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/videos`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...getPublishedVideos().map((video) => ({
      url: `${baseUrl}${videoPath(video.slug)}`,
      lastModified: new Date(video.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [...staticRoutes, ...videoRoutes];
}

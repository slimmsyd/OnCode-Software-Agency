# OnCode Video Pages Implementation Plan

> **For agentic workers:** Steps use checkbox (`- [x]`) syntax for tracking. Execute in order and verify before moving on.

**Goal:** Ship the clipping strategy video page at `/videos/earn-money-clipping-for-creators`, a minimal `/videos` hub, technical SEO files, and embeds on `/creator-distribution` and the homepage.

**Architecture:** A typed `VideoRecord` registry in `src/app/videos/videos.ts` feeds the page route, hub, JSON-LD builders, sitemaps, and embeds. Client components handle only the facade, chapter seeking, transcript tracking, and CTA tracking.

**Tech Stack:** Next.js 14.2 App Router, React 18, TypeScript, Tailwind CSS, existing analytics helper, existing `PILOT_SNAPSHOT` data.

**Spec:** `docs/superpowers/specs/2026-12-15-video-pages-design.md`

## Global Constraints

- No em dashes in page copy.
- One H1 per page.
- VideoObject `name` is the exact YouTube title. H1 is the clean sentence-case answer.
- Stat line must be exactly: `In a 26-day pilot, a brand-new clip channel with 0 followers and $0 ad spend earned 202,671 organic views.`
- Use local assets under `/video-pages/` (lowercase). Do not use `public/Videos/` (uppercase, existing legacy folder).
- Everything for the video page is public only from the registry's `published` records.
- Do not commit or push unless Sydney asks.

---

### Task 1: Assets and transcript

**Files:**
- Create: `my-app/public/video-pages/ix32WLcJBw4-1280x720.jpg`
- Create: `my-app/public/video-pages/ix32WLcJBw4-og-1200x630.jpg`
- Create: `my-app/src/app/videos/content/transcripts/ix32WLcJBw4.ts`

- [x] Download YouTube maxres thumbnail and crop 1200x630 OG image.
- [x] Write cleaned transcript from `longform/transcript.txt` with name fixes: OnCode, Forward Deployed Engineer, Naval Ravikant, Kai Cenat, attention spans, creator, cha-ching.
- [x] Verify files exist and image dimensions are 1280x720 and 1200x630.

### Task 2: Video types, registry, and featured constants

**Files:**
- Create: `my-app/src/app/videos/featured-video.ts`
- Create: `my-app/src/app/videos/videos.ts`
- Create: `my-app/src/app/videos/content/earn-money-clipping-for-creators.ts`
- Modify: `my-app/src/app/components/redesign/creator-distribution/creator-distribution-data.ts` (add `PILOT_STAT_LINE`)

- [x] Add exported constants: `FLAGSHIP_VIDEO_SLUG`, `FLAGSHIP_VIDEO_PATH`, `FLAGSHIP_VIDEO_YOUTUBE_ID`, `FLAGSHIP_VIDEO_THUMBNAIL`, `FLAGSHIP_VIDEO_H1`, `FLAGSHIP_VIDEO_PROOF_LINE`, `VIDEO_SEEK_EVENT`.
- [x] Add `VideoRecord`, `VideoChapter`, `VideoFaqItem`, `VideoClip` interfaces.
- [x] Add registry, `getPublishedVideos`, `getPublishedVideoBySlug`, `videoPath`, `videoUrl`, `formatDuration`, `formatDurationWords`, `formatIsoDuration`, `formatDisplayDate`.
- [x] Add `PILOT_STAT_LINE` built from `PILOT_SNAPSHOT`.
- [x] Author flagship record with 20 chapters, 6 takeaways, 6 FAQs, 2 clips, transcript import, Cal CTA.
- [x] Run `npx tsc --noEmit` and fix type errors.

### Task 3: JSON-LD builders

**Files:**
- Create: `my-app/src/app/videos/videos-schema.ts`

- [x] `buildVideoPageSchema(video)` returns `@graph` with VideoObject, Person, FAQPage, BreadcrumbList.
- [x] `buildVideosHubSchema(videos)` returns `@graph` with ItemList and BreadcrumbList.
- [x] `VideoObject` includes `hasPart` Clips, `SeekToAction`, `transcript`, `author`, `publisher`.
- [x] Verify serialized JSON contains `VideoObject`, `Clip`, `SeekToAction`, `FAQPage`, `Person`, `BreadcrumbList`.

### Task 4: Video page components and route

**Files:**
- Create: `my-app/src/app/components/redesign/videos/VideoFacade.tsx`
- Create: `my-app/src/app/components/redesign/videos/VideoChapters.tsx`
- Create: `my-app/src/app/components/redesign/videos/VideoTranscript.tsx`
- Create: `my-app/src/app/components/redesign/videos/VideoCtaLink.tsx`
- Create: `my-app/src/app/components/redesign/videos/VideoPage.tsx`
- Create: `my-app/src/app/videos/[slug]/page.tsx`
- Modify: `my-app/src/lib/analytics.ts` (add video events)

- [x] Facade: `useState` start time, read `?t=` on mount, listen for `VIDEO_SEEK_EVENT`, load `youtube-nocookie.com` iframe with `autoplay=1&start=`, plain YouTube link, duration badge, play button tracking.
- [x] Chapters: anchor `?t=seconds`, intercept click to dispatch seek event, update URL, scroll player into view, track chapter.
- [x] Transcript: `<details>` with `onToggle` tracking first open.
- [x] CTA: external Cal link with `target="_blank"`, tracking.
- [x] Page: nav, hero, TL;DR, facade and proof strip, chapters, takeaways, FAQ, Services as Software block, transcript, author box, related links/CTA, footer.
- [x] Route: `generateStaticParams`, `dynamicParams = false`, `generateMetadata` (canonical, OG `video.other`, Twitter), schema, `notFound()`.
- [x] Run `npx tsc --noEmit`.

### Task 5: `/videos` hub

**Files:**
- Create: `my-app/src/app/videos/page.tsx`
- Create: `my-app/src/app/components/redesign/videos/VideosHub.tsx`

- [x] Hub metadata with canonical and OG/Twitter.
- [x] Hub renders intro, Services as Software definition, featured video card with thumbnail, H1, TL;DR, date, duration, link.
- [x] Add ItemList and BreadcrumbList JSON-LD.
- [x] Run `npx tsc --noEmit`.

### Task 6: Technical SEO files

**Files:**
- Modify: `my-app/public/robots.txt`
- Modify: `my-app/src/app/sitemap.ts`
- Create: `my-app/src/app/video-sitemap.xml/route.ts`
- Create: `my-app/public/llms.txt`
- Modify: `my-app/src/app/layout.tsx` (`twitter.creator` to `@OncodeAI`)
- Modify: `my-app/src/app/lib/organization-schema.ts` (add YouTube, LinkedIn to `SAME_AS`)

- [x] Rewrite robots.txt with AI crawler allow groups including GPTBot, no `/_next/`, no crawl delay, both sitemaps.
- [x] Add `/videos` and published videos to `sitemap.ts` with real `lastModified`; replace build-time dates with a recorded constant.
- [x] Add `/video-sitemap.xml` route with `video:video` fields.
- [x] Add `llms.txt` listing services, videos hub, and flagship page.
- [x] Update global metadata and organization `sameAs`.

### Task 7: Cross-site embeds and navigation

**Files:**
- Modify: `my-app/src/app/components/redesign/creator-distribution/CreatorDistributionPage.tsx`
- Modify: `my-app/src/app/components/redesign/creator-distribution/CreatorDistributionSection.tsx`
- Modify: `my-app/src/app/components/redesign/RedesignFooter.tsx`
- Modify: `my-app/src/app/components/redesign/HomeNavigation.tsx`

- [x] Add "Watch the strategy" section with `VideoFacade` on `/creator-distribution` after `PilotTelemetryLedger`.
- [x] Add homepage link card "Watch how we got 202,671 views in 26 days" under the pilot receipt, using `featured-video.ts` constants only.
- [x] Add `/videos` link to footer and `RESOURCE_LINKS`.

### Task 8: Verification

- [x] `npx tsc --noEmit` passes.
- [x] `npx next build` passes.
- [x] Start production server on a local port.
- [x] Curl `/videos/earn-money-clipping-for-creators`: H1, TL;DR, stat line, transcript present, JSON-LD parses, VideoObject fields match.
- [x] Curl `/videos`, `/video-sitemap.xml`, `/sitemap.xml`, `/robots.txt`, `/llms.txt`.
- [x] Browser check: play facade loads iframe, chapter link loads player at timestamp, `?t=80` loads player, transcript expands.
- [x] Report any issues and note Search Console/Rich Results steps that need a deployed URL.

# OnCode Video Pages Design

Date: 2026-12-15
Status: Approved by Sydney
Repo: `OnCode-Software-Agency/my-app` (Next.js 14 App Router)

## Goal

Give every OnCode YouTube video a permanent, indexable page on `0ncode.com`, starting with the clipping strategy video (`ix32WLcJBw4`). The page is the canonical home for the video's search and AI-answer content. YouTube stays the distribution channel.

## Confirmed decisions

- Flagship video: `ix32WLcJBw4`, YouTube title `stop clipping for free: how to earn money by earning the creator money`.
- Channel ID: `UCotnaeB9ultOBKkFeiNozWg`. Channel label: `OncodeAI - Sydney Sanders`.
- H1: `How to earn money clipping videos for creators`.
- Slug: `/videos/earn-money-clipping-for-creators`.
- Data store: typed TypeScript records in the repo, not Supabase or MDX.
- `GPTBot` is allowed in `robots.txt` (Sydney confirmed). Search crawlers stay allowed too.
- "About 4 hours of hands-on setup" is approved copy.
- Links come from existing constants: Cal, Substack, LinkedIn, X, YouTube.
- Scope: flagship page, minimal `/videos` hub, technical SEO files, and embeds on `/creator-distribution` and the homepage.

## Inputs

- Chapters: `~/Desktop/clipping-strategy-chapters-v01.txt` (20 chapters).
- Clean transcript: `Desktop/Projects/OnCode/clipping/2026-12-14-sydney-creatorinput/longform/transcript.txt` and `.srt`.
- Pilot stats: existing `PILOT_SNAPSHOT` in `creator-distribution-data.ts` (Nov 16 to Dec 11, 2026).
- Upload timestamp: `2026-12-14T18:50:56+00:00` from the channel RSS feed.
- Duration: 751 seconds (`12:31`).
- Thumbnail: `https://i.ytimg.com/vi/ix32WLcJBw4/maxresdefault.jpg`, saved locally as a page thumbnail and a 1200x630 OG crop.

## Architecture

One typed `VideoRecord` per video. Pages, JSON-LD, sitemap, video sitemap and the hub all read from the registry. Adding a video means adding a record and an asset pair; no other route code changes.

Files:

- `src/app/videos/videos.ts`: types, registry, lookup helpers, duration/date formatting.
- `src/app/videos/featured-video.ts`: tiny constants used by client embeds so the full transcript and record never enter the client bundle.
- `src/app/videos/content/transcripts/ix32WLcJBw4.ts`: cleaned transcript text.
- `src/app/videos/content/earn-money-clipping-for-creators.ts`: flagship record.
- `src/app/videos/videos-schema.ts`: JSON-LD builders.
- `src/app/videos/page.tsx`: `/videos` hub.
- `src/app/videos/[slug]/page.tsx`: dynamic video route with `generateStaticParams`, `generateMetadata`, and `notFound()`.
- `src/app/components/redesign/videos/`: `VideoPage`, `VideoFacade` (client), `VideoChapters` (client), `VideoTranscript` (client), and `VideoCtaLink` (client).
- `public/video-pages/ix32WLcJBw4-1280x720.jpg` and `ix32WLcJBw4-og-1200x630.jpg`.
- `src/app/video-sitemap.xml/route.ts`: video sitemap.
- `public/llms.txt`, `public/robots.txt`, `src/app/sitemap.ts`.

Draft records: only records with `status: "published"` appear in routes, static params, sitemaps, hub and `llms.txt`.

## Page template

Visual system matches `/creator-distribution` and `/email-triage`: white background, `#111` type, hairline `black/10` borders, light display headings, Newsreader italic for short editorial notes, sharp square buttons, `RedesignNav` inner and `RedesignFooter`.

Order:

1. Hero: eyebrow (OnCode Videos / topic), H1, byline (Sydney Sanders, Founder; published and updated dates; 12 min 31 sec watch).
2. TL;DR callout with label "The short answer" and the exact stat line.
3. Click-to-load facade (thumbnail, play button, local 16:9 thumbnail, `youtube-nocookie.com` iframe on click, plain "Watch on YouTube" link). Honors `?t=seconds` on load. Proof strip from `PILOT_SNAPSHOT` plus the approved 4-hour figure.
4. Chapters: 20 rows with `?t=seconds` links and one-line summaries. Clicking loads the player at that second.
5. Key takeaways: six full-sentence bullets.
6. FAQ: six visible question/answer pairs.
7. "What is Services as Software?" definition block.
8. Transcript: `<details>` collapsed by default, present in the HTML.
9. Author box: Sydney Sanders, existing photo, links to YouTube, Substack, LinkedIn.
10. Related: link to `/videos`, related service `/creator-distribution`, primary CTA to Cal, secondary CTA to `/creator-distribution`. Related videos hidden until more exist.

## Flagship copy

- Title tag: `How to earn money clipping videos for creators` (layout template adds `| OnCode Software Agency`).
- Meta description: `Learn the clipping strategy that earned 202,671 organic views in 26 days: qualify a creator, build leverage with free clips, and pitch a paid deal.`
- TL;DR: `To earn money clipping videos for creators, build a fan page for a creator you already watch, post clips with AI agents, and track clicks to their product until you have proof. Then pitch a paid arrangement: the goal is to earn money by earning the creator money.`
- Exact stat line, generated from `PILOT_SNAPSHOT` as `PILOT_STAT_LINE`: `In a 26-day pilot, a brand-new clip channel with 0 followers and $0 ad spend earned 202,671 organic views.`
- Published: Dec 14, 2026. Updated: Dec 15, 2026.

## Structured data

- `VideoObject`: `@id` page URL + `#video`, `name` exact YouTube title, `description` TL;DR, `thumbnailUrl` YouTube maxres URL, `uploadDate` `2026-12-14T18:50:56+00:00`, `duration` `PT12M31S`, `embedUrl`, `url`, `inLanguage: en`, `author` `#sydney-sanders`, `publisher` `#organization`, `transcript` cleaned text.
- `hasPart`: `Clip` entries for results (80 to 113) and the goal (113 to 154).
- `potentialAction`: `SeekToAction` targeting page URL `?t={seek_to_second_number}`.
- `Person` `https://www.0ncode.com/#sydney-sanders`, jobTitle `Founder, OnCode Software Agency`, `worksFor` `#organization`, `sameAs`: YouTube, Substack, LinkedIn, X.
- `FAQPage`.
- `BreadcrumbList`: Home, Videos, H1.
- Hub: `ItemList` and `BreadcrumbList`.
- Add YouTube and LinkedIn to `organization-schema.ts` `SAME_AS`.

## Technical SEO

- `robots.txt`: remove `/_next/` and `Crawl-delay`; allow AI crawlers including `GPTBot`; keep `/api/`, `/onboarding/`, `/admin/` blocked in each group; list both sitemaps.
- `sitemap.ts`: add `/videos` and each published video with real lastmod; stop using build-time `new Date()` for static entries.
- `/video-sitemap.xml`: video extension entries.
- `llms.txt`: OnCode description, services, `/videos`, flagship page.
- Per-video metadata: canonical, OG `video.other`, 1200x630 OG image, Twitter card.
- Fix global Twitter creator handle to `@OncodeAI`.

## Embeds and cross-links

- `/creator-distribution`: add a "Watch the strategy" section after the pilot proof with the facade, a short description, and links to the video page and `/videos`.
- Homepage `CreatorDistributionSection`: add a "Watch how we got 202,671 views in 26 days" link card under the pilot receipt.
- Add `/videos` to footer and Resources menu.

## Verification

- `npx tsc --noEmit`.
- `npm run build` (or `npx next build` if Prisma generate is unrelated).
- Curl checks for all routes and JSON-LD parsing; verify required schema fields.
- Browser check for facade click, chapter jump, transcript expand, and `?t=80` behavior.

## Out of scope

- Backfilling other videos, topic hubs, topic filters, Shorts support, Supabase automation, cross-post drafts, YouTube description update, Search Console actions.

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { SERVICES_AS_SOFTWARE_DEFINITION } from "@/app/videos/definitions";
import {
  formatDisplayDate,
  formatDuration,
  formatDurationWords,
  youtubeWatchUrl,
  type VideoRecord,
} from "@/app/videos/videos";
import {
  LINKEDIN_PROFILE_URL,
  SUBSTACK_URL,
  YOUTUBE_CHANNEL_URL,
} from "@/app/videos/videos-schema";
import RedesignNav from "../RedesignNav";
import RedesignFooter from "../RedesignFooter";
import {
  EDITORIAL_SERIF_FONT,
  formatWhole,
  PILOT_SNAPSHOT,
  PILOT_STAT_LINE,
} from "../creator-distribution/creator-distribution-data";
import VideoCtaLink from "./VideoCtaLink";
import VideoChapters from "./VideoChapters";
import VideoFacade from "./VideoFacade";
import VideoTranscript from "./VideoTranscript";

const sectionHeading: CSSProperties = {
  margin: "0 0 28px",
  fontSize: "clamp(30px, 3.6vw, 42px)",
  fontWeight: 300,
  lineHeight: 1.08,
  letterSpacing: "-0.025em",
};

const eyebrow = "mb-3 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]";

export default function VideoPage({ video }: { video: VideoRecord }) {
  const published = formatDisplayDate(video.publishedAt);
  const updated = formatDisplayDate(video.updatedAt);
  const durationLabel = formatDuration(video.durationSeconds);
  const durationWords = formatDurationWords(video.durationSeconds);
  const watchUrl = youtubeWatchUrl(video.youtubeId);

  const proofMetrics = [
    {
      label: "Organic views",
      value: formatWhole(PILOT_SNAPSHOT.totalViews),
    },
    { label: "Days", value: formatWhole(PILOT_SNAPSHOT.days) },
    {
      label: "Starting followers",
      value: formatWhole(PILOT_SNAPSHOT.startingFollowers),
    },
    { label: "Ad spend", value: `$${PILOT_SNAPSHOT.adSpendUsd}` },
    { label: "Hands-on setup", value: "About 4 hours" },
  ] as const;

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <RedesignNav variant="inner" />

      <main className="pt-28">
        {/* 1. Hero */}
        <section
          aria-labelledby="video-title"
          data-screen-label="Video Hero"
          className="px-6 pb-10 pt-8 sm:pt-12"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              <Link
                href="/videos"
                className="underline-offset-4 hover:text-[#111] hover:underline"
              >
                OnCode Videos
              </Link>
              {video.topics.map((topic) => (
                <span
                  key={topic}
                  className="border border-black/10 bg-[#fafafa] px-2 py-0.5 text-[#4b5563]"
                >
                  {topic}
                </span>
              ))}
            </p>

            <h1
              id="video-title"
              className="max-w-[22ch] text-[#111111]"
              style={{
                fontSize: "clamp(36px, 5.2vw, 60px)",
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                margin: "0 0 22px",
              }}
            >
              {video.h1}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#6b7280]">
              <span className="font-medium text-[#111]">
                Sydney Sanders, Founder
              </span>
              <span aria-hidden>·</span>
              <span>
                Published{" "}
                <time dateTime={video.publishedAt}>{published}</time>
              </span>
              <span aria-hidden>·</span>
              <span>
                Updated <time dateTime={video.updatedAt}>{updated}</time>
              </span>
              <span aria-hidden>·</span>
              <span>{durationWords} watch</span>
            </div>
          </div>
        </section>

        {/* 2. TL;DR */}
        <section
          aria-labelledby="tldr-heading"
          data-screen-label="Video TLDR"
          className="px-6 pb-10"
        >
          <div className="mx-auto max-w-[1000px]">
            <div className="border border-black/10 bg-[#fafafa] p-6 sm:p-8">
              <p
                id="tldr-heading"
                className="m-0 mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6b7280]"
              >
                The short answer
              </p>
              <p
                className="m-0 max-w-[70ch] text-[#111111]"
                style={{
                  fontSize: "clamp(19px, 2vw, 22px)",
                  fontWeight: 400,
                  lineHeight: 1.55,
                  textWrap: "pretty",
                }}
              >
                {video.tldr}
              </p>
              <p
                className="m-0 mt-5 border-t border-black/10 pt-4 text-[16px] italic text-[#4b5563]"
                style={{ fontFamily: EDITORIAL_SERIF_FONT }}
              >
                {PILOT_STAT_LINE}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Video facade and pilot proof */}
        <section
          aria-label="Video player"
          data-screen-label="Video Player"
          className="px-6 pb-16"
        >
          <div className="mx-auto max-w-[1000px]">
            <VideoFacade
              youtubeId={video.youtubeId}
              slug={video.slug}
              title={video.youtubeTitle}
              thumbnailSrc={video.thumbnail.src}
              thumbnailAlt={video.thumbnail.alt}
              durationLabel={durationLabel}
              source="video_page"
            />

            <dl className="mt-6 grid grid-cols-2 border-l border-t border-black/10 bg-[#0a0a0a] text-white sm:grid-cols-5">
              {proofMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-b border-r border-white/15 p-4 sm:p-5"
                >
                  <dt className="text-[12px] font-medium tracking-[0.04em] text-white/60">
                    {metric.label}
                  </dt>
                  <dd className="m-0 mt-1.5 text-[22px] font-light tabular-nums tracking-[-0.02em] text-white">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p
              className="mt-4 text-[14px] italic text-[#6b7280]"
              style={{ fontFamily: EDITORIAL_SERIF_FONT }}
            >
              Snapshot from {PILOT_SNAPSHOT.dateRange}. Organic short-form
              distribution only.
            </p>
          </div>
        </section>

        {/* 4. Chapters */}
        <section
          aria-labelledby="chapters-heading"
          data-screen-label="Video Chapters"
          className="border-t border-black/10 px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className={eyebrow}>Jump to the part you need</p>
            <h2 id="chapters-heading" style={sectionHeading}>
              Chapters
            </h2>
            <VideoChapters slug={video.slug} chapters={video.chapters} />
          </div>
        </section>

        {/* 5. Key takeaways */}
        <section
          aria-labelledby="takeaways-heading"
          data-screen-label="Video Takeaways"
          className="border-t border-black/10 bg-[#fafafa] px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className={eyebrow}>The short version</p>
            <h2 id="takeaways-heading" style={sectionHeading}>
              Key takeaways
            </h2>
            <ul className="m-0 max-w-[900px] list-none border-t border-black/10 p-0">
              {video.takeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex gap-3 border-b border-black/10 py-4 text-[17px] leading-[1.55] text-[#1c1917]"
                >
                  <span aria-hidden className="mt-[2px] text-[#6b7280]">
                    -
                  </span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. FAQ */}
        <section
          aria-labelledby="faq-heading"
          data-screen-label="Video FAQ"
          className="border-t border-black/10 px-6 py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
            <div>
              <p className={eyebrow}>Answers first</p>
              <h2
                id="faq-heading"
                style={{ ...sectionHeading, margin: "0 0 16px" }}
              >
                Frequently asked questions
              </h2>
            </div>
            <div className="border-t border-black/10">
              {video.faq.map((item) => (
                <div
                  key={item.question}
                  className="border-b border-black/10 py-6 first:pt-0"
                >
                  <h3
                    className="m-0 text-[#111]"
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {item.question}
                  </h3>
                  <p className="m-0 mt-3 max-w-[66ch] text-[16px] leading-[1.7] text-[#4b5563]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Services as Software */}
        <section
          aria-labelledby="services-as-software-heading"
          data-screen-label="Services as Software"
          className="border-t border-black/10 px-6 py-14"
        >
          <div className="mx-auto max-w-[1000px]">
            <div className="grid grid-cols-1 gap-6 border border-black/10 bg-[#fafafa] p-6 sm:grid-cols-[280px_1fr] sm:p-8">
              <h2
                id="services-as-software-heading"
                className="m-0 text-[#111]"
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                }}
              >
                What is Services as Software?
              </h2>
              <p className="m-0 max-w-[66ch] text-[16px] leading-[1.7] text-[#4b5563]">
                {SERVICES_AS_SOFTWARE_DEFINITION}
              </p>
            </div>
          </div>
        </section>

        {/* 8. Transcript */}
        <section
          aria-labelledby="transcript-heading"
          data-screen-label="Video Transcript"
          className="border-t border-black/10 px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className={eyebrow}>Read or skim</p>
            <h2 id="transcript-heading" style={sectionHeading}>
              Full transcript
            </h2>
            <VideoTranscript slug={video.slug} transcript={video.transcript} />
          </div>
        </section>

        {/* 9. Author */}
        <section
          aria-label="About the author"
          data-screen-label="Video Author"
          className="border-t border-black/10 px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1000px]">
            <div className="grid grid-cols-1 gap-6 border border-black/10 bg-[#fafafa] p-6 sm:grid-cols-[132px_1fr] sm:gap-8 sm:p-8">
              <Image
                src="/redesign/people/sydney-sanders.jpeg"
                alt="Sydney Sanders, Founder of OnCode"
                width={683}
                height={1024}
                className="h-auto w-[132px] object-cover"
              />
              <div>
                <p className="m-0 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
                  About the author
                </p>
                <h2
                  className="text-[#111]"
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    lineHeight: 1.2,
                    letterSpacing: "-0.015em",
                    margin: "8px 0 12px",
                  }}
                >
                  Sydney Sanders
                </h2>
                <p className="m-0 max-w-[64ch] text-[16px] leading-[1.7] text-[#4b5563]">
                  Sydney Sanders is the founder of OnCode Software Agency,
                  building websites, web applications, custom software, and AI
                  agent workflows for businesses with real operations. Watch
                  more walkthroughs on YouTube, read the Substack, or connect
                  on LinkedIn.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#111] underline-offset-4 hover:underline"
                  >
                    OncodeAI - Sydney Sanders on YouTube{" "}
                    <ExternalLink size={13} aria-hidden />
                  </a>
                  <a
                    href={SUBSTACK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#111] underline-offset-4 hover:underline"
                  >
                    Substack <ExternalLink size={13} aria-hidden />
                  </a>
                  <a
                    href={LINKEDIN_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#111] underline-offset-4 hover:underline"
                  >
                    LinkedIn <ExternalLink size={13} aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Related and CTA */}
        <section
          aria-labelledby="related-heading"
          data-screen-label="Video Next Step"
          className="border-t border-black/10 bg-[#0a0a0a] px-6 py-16 text-white sm:py-20"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className="mb-3 text-[13px] font-medium tracking-[0.04em] text-white/60">
              Next step
            </p>
            <h2
              id="related-heading"
              className="text-white"
              style={{ ...sectionHeading, margin: "0 0 14px" }}
            >
              Want this running for your archive?
            </h2>
            <p className="m-0 mb-7 max-w-[64ch] text-[16px] leading-[1.7] text-white/75">
              {video.relatedService.label} is OnCode&apos;s done-for-you
              version: automated clipping, posting, and A/B testing across
              TikTok, Instagram Reels, and YouTube Shorts, starting at $1,000
              per month. Browse more videos on the{" "}
              <Link
                href="/videos"
                className="text-white underline underline-offset-4 hover:text-white/80"
              >
                OnCode Videos
              </Link>{" "}
              page.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <VideoCtaLink
                href={video.cta.href}
                label={video.cta.label}
                slug={video.slug}
                source="video_page_cta"
                variant="onDarkPrimary"
              />
              <VideoCtaLink
                href={video.relatedService.href}
                label={`Explore ${video.relatedService.label}`}
                slug={video.slug}
                source="video_page_related_service"
                variant="onDarkOutline"
              />
            </div>
            <p
              className="m-0 mt-6 text-[14px] text-white/55"
              style={{ fontFamily: EDITORIAL_SERIF_FONT }}
            >
              Prefer YouTube?{" "}
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 underline underline-offset-4 hover:text-white"
              >
                Watch this video on YouTube
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <RedesignFooter />
    </div>
  );
}

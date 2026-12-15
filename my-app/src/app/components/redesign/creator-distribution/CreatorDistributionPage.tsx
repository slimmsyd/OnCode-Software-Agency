import { Check } from "lucide-react";
import Link from "next/link";
import RedesignNav from "../RedesignNav";
import RedesignFooter from "../RedesignFooter";
import { sharpButtonClass, sharpButtonOnDarkClass } from "../sharp-button";
import { FLAGSHIP_VIDEO_SLUG } from "../../../videos/featured-video";
import {
  formatDuration,
  getPublishedVideoBySlug,
  videoPath,
} from "../../../videos/videos";
import VideoFacade from "../videos/VideoFacade";
import PilotTelemetryLedger from "./PilotTelemetryLedger";
import CreatorBookingSection from "./CreatorBookingSection";
import {
  CREATOR_BOOKING_ANCHOR,
  CREATOR_PACKAGES,
  PIPELINE_STAGES,
  PLATFORMS,
  PROBLEM_COLUMNS,
  SCOPE_NOTES,
} from "./creator-distribution-data";

const OPERATING_INVARIANTS = [
  { label: "Starting investment", value: "$1,000 / month" },
  { label: "Extra filming required", value: "Zero minutes" },
  { label: "Channel architecture", value: "Dedicated clip channels" },
  { label: "Optimization loop", value: "Ongoing A/B hook & format tests" },
] as const;

export default function CreatorDistributionPage() {
  const flagshipVideo = getPublishedVideoBySlug(FLAGSHIP_VIDEO_SLUG);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <RedesignNav variant="inner" />

      <main className="pt-28">
        {/* 1. Editorial Hero */}
        <section
          aria-labelledby="creator-hero-heading"
          data-screen-label="Creator Distribution Hero"
          className="px-6 pb-20 pt-8 sm:pb-24 sm:pt-12"
        >
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-end gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <p className="mb-5 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
                OnCode Automation Services (Creator Edition)
              </p>
              <h1
                id="creator-hero-heading"
                className="max-w-[20ch] text-[#111111]"
                style={{
                  fontSize: "clamp(38px, 5.4vw, 62px)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  margin: "0 0 24px",
                }}
              >
                Turn your long-form archive into a daily distribution engine,
                without filming another minute.
              </h1>
              <p
                className="max-w-[620px] text-[#4b5563]"
                style={{
                  fontSize: 18,
                  fontWeight: 400,
                  lineHeight: 1.65,
                  margin: "0 0 32px",
                  textWrap: "pretty",
                }}
              >
                OnCode builds and runs your automated short-form clipping
                pipeline across TikTok, Instagram Reels, and YouTube Shorts,
                complete with built-in A/B testing and performance analytics,
                starting at{" "}
                <strong className="font-semibold text-[#111111]">
                  $1,000/month
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`#${CREATOR_BOOKING_ANCHOR}`}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 ease-out hover:bg-[#262626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Book a 15-Minute Distribution Audit
                </a>
                <a href="#packages" className={`px-5 ${sharpButtonClass}`}>
                  View packages
                </a>
              </div>
            </div>

            {/* Right: Crisp operating spec ledger */}
            <aside
              aria-label="Distribution pipeline summary"
              className="border border-black/15 bg-[#fafafa]"
            >
              <div className="border-b border-black/10 px-5 py-4">
                <p className="m-0 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
                  Active platforms
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {PLATFORMS.map((platform) => (
                    <span
                      key={platform}
                      className="border border-black/15 bg-white px-2.5 py-1 text-[13px] font-medium text-[#111111]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
              <dl className="divide-y divide-black/10">
                {OPERATING_INVARIANTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="text-[13px] text-[#6b7280]">{item.label}</dt>
                    <dd className="m-0 text-right text-[14px] font-medium text-[#111111]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* 2. The Problem We Solve */}
        <section
          aria-labelledby="creator-problem-heading"
          data-screen-label="Creator Problem"
          className="border-t border-black/10 bg-white px-6 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-3 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              The problem we solve
            </p>
            <h2
              id="creator-problem-heading"
              className="mb-12 max-w-[24ch] text-[#111111]"
              style={{
                fontSize: "clamp(30px, 4vw, 44px)",
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                margin: "0 0 48px",
              }}
            >
              Great long-form archives go unseen when distribution depends on
              manual editing.
            </h2>

            <div className="grid grid-cols-1 gap-10 border-t border-black/10 pt-10 md:grid-cols-2 md:gap-16">
              {PROBLEM_COLUMNS.map((column) => (
                <div key={column.heading}>
                  <h3
                    className="mb-3 text-[#111111]"
                    style={{
                      fontSize: 21,
                      fontWeight: 600,
                      lineHeight: 1.25,
                      letterSpacing: "-0.015em",
                      margin: "0 0 12px",
                    }}
                  >
                    {column.heading}
                  </h3>
                  <p
                    className="max-w-[54ch] text-[#4b5563]"
                    style={{
                      fontSize: 16,
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {column.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. The Memorable Band: 26-Day Pilot Telemetry Ledger */}
        <PilotTelemetryLedger />

        {/* 3b. Watch the strategy behind the pilot */}
        {flagshipVideo && (
          <section
            aria-labelledby="creator-video-heading"
            data-screen-label="Creator Distribution Video"
            className="border-b border-black/10 bg-white px-6 py-20 sm:py-24"
          >
            <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
                  Watch the strategy
                </p>
                <h2
                  id="creator-video-heading"
                  className="text-[#111111]"
                  style={{
                    fontSize: "clamp(30px, 4vw, 44px)",
                    fontWeight: 300,
                    lineHeight: 1.08,
                    letterSpacing: "-0.025em",
                    margin: "0 0 16px",
                  }}
                >
                  How we got 202,671 organic views in 26 days.
                </h2>
                <p
                  className="max-w-[54ch] text-[#4b5563]"
                  style={{
                    fontSize: 16,
                    lineHeight: 1.65,
                    margin: "0 0 24px",
                    textWrap: "pretty",
                  }}
                >
                  Sydney walks through the clipping strategy, how to qualify a
                  creator, and how AI agents cut the clips. About 4 hours of
                  hands-on setup, then roughly 30 to 45 minutes a week across
                  three accounts.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={videoPath(flagshipVideo.slug)}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 ease-out hover:bg-[#262626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    Watch the full video
                  </Link>
                  <Link href="/videos" className={`px-5 ${sharpButtonClass}`}>
                    All videos
                  </Link>
                </div>
              </div>
              <VideoFacade
                youtubeId={flagshipVideo.youtubeId}
                slug={flagshipVideo.slug}
                title={flagshipVideo.youtubeTitle}
                thumbnailSrc={flagshipVideo.thumbnail.src}
                thumbnailAlt={flagshipVideo.thumbnail.alt}
                durationLabel={formatDuration(flagshipVideo.durationSeconds)}
                source="creator_distribution_page"
                playerId="creator-video-player"
              />
            </div>
          </section>
        )}

        {/* 4. Sequential 5-Stage Pipeline */}
        <section
          id="pipeline"
          aria-labelledby="creator-pipeline-heading"
          data-screen-label="Creator Distribution Pipeline"
          className="bg-white px-6 py-24 sm:py-28"
        >
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              What OnCode builds and runs for you
            </p>
            <h2
              id="creator-pipeline-heading"
              className="mb-4 text-[#111111]"
              style={{
                fontSize: "clamp(34px, 4.6vw, 52px)",
                fontWeight: 300,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                margin: "0 0 16px",
              }}
            >
              Five stages, running every day.
            </h2>
            <p
              className="mb-14 max-w-[600px] text-[#4b5563]"
              style={{ fontSize: 17, lineHeight: 1.65, margin: "0 0 56px" }}
            >
              Built for creators, podcasters, public speakers, thought leaders,
              and founders who already have the recordings and want reliable
              daily reach without adding headcount.
            </p>

            <div>
              {PIPELINE_STAGES.map((stage) => (
                <div
                  key={stage.num}
                  className="grid grid-cols-[44px_1fr] gap-x-6 gap-y-2 border-t border-black/10 px-2 py-8 transition-colors duration-200 ease-out hover:bg-[#fafafa] md:grid-cols-[64px_320px_1fr] md:gap-8"
                >
                  <span className="pt-1 text-[14px] font-medium tabular-nums text-black/40">
                    {stage.num}
                  </span>
                  <h3
                    className="col-start-2 text-[#111111] md:col-start-auto"
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      letterSpacing: "-0.015em",
                      margin: 0,
                    }}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className="col-start-2 max-w-[560px] text-[#4b5563] md:col-start-auto"
                    style={{ fontSize: 15, lineHeight: 1.65, margin: 0 }}
                  >
                    {stage.summary}
                  </p>
                </div>
              ))}
              <div className="border-t border-black/10" />
            </div>
          </div>
        </section>

        {/* 5. Packages & Pricing */}
        <section
          id="packages"
          aria-labelledby="creator-packages-heading"
          data-screen-label="Creator Distribution Packages"
          className="border-t border-black/10 bg-[#fafafa] px-6 py-24 sm:py-28"
          style={{ scrollMarginTop: 96 }}
        >
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              Packages & pricing
            </p>
            <h2
              id="creator-packages-heading"
              className="text-[#111111]"
              style={{
                fontSize: "clamp(34px, 4.6vw, 52px)",
                fontWeight: 300,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                margin: "0 0 16px",
              }}
            >
              Productized retainers built for high-output archives.
            </h2>
            <p
              className="max-w-[600px] text-[#4b5563]"
              style={{ fontSize: 17, lineHeight: 1.65, margin: "0 0 48px" }}
            >
              Start with consistent daily publishing on one dedicated clip
              channel, or scale across multiple segmented channels wired to your
              offers and events.
            </p>

            {/* Architectural two-tier split (no rounded SaaS cards) */}
            <div className="grid grid-cols-1 border border-black/15 lg:grid-cols-2">
              {CREATOR_PACKAGES.map((pkg) => {
                const isDark = pkg.emphasized;
                return (
                  <article
                    key={pkg.id}
                    className={`flex flex-col justify-between gap-8 p-8 sm:p-10 ${
                      isDark
                        ? "border-t border-black/15 bg-[#0a0a0a] text-white lg:border-l lg:border-t-0"
                        : "bg-white text-[#111111]"
                    }`}
                  >
                    <div>
                      <p
                        className={`mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                          isDark ? "text-white/60" : "text-[#6b7280]"
                        }`}
                      >
                        {pkg.tierLabel}
                      </p>
                      <h3
                        className={isDark ? "text-white" : "text-[#111111]"}
                        style={{
                          fontSize: 26,
                          fontWeight: 600,
                          lineHeight: 1.2,
                          letterSpacing: "-0.02em",
                          margin: "0 0 12px",
                        }}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`tabular-nums ${
                          isDark ? "text-white" : "text-[#111111]"
                        }`}
                        style={{
                          fontSize: 28,
                          fontWeight: 300,
                          lineHeight: 1.15,
                          letterSpacing: "-0.025em",
                          margin: "0 0 16px",
                        }}
                      >
                        {pkg.priceRange}
                      </p>
                      <p
                        className={isDark ? "text-white/75" : "text-[#4b5563]"}
                        style={{
                          fontSize: 15,
                          lineHeight: 1.6,
                          margin: "0 0 28px",
                        }}
                      >
                        {pkg.audienceNote}
                      </p>

                      <ul
                        className={`m-0 flex list-none flex-col gap-3.5 border-t p-0 pt-6 ${
                          isDark ? "border-white/15" : "border-black/10"
                        }`}
                      >
                        {pkg.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Check
                              size={16}
                              aria-hidden
                              className={`mt-1 shrink-0 ${
                                isDark ? "text-white" : "text-[#111111]"
                              }`}
                            />
                            <span
                              className={`text-[15px] leading-relaxed ${
                                isDark ? "text-white/85" : "text-[#4b5563]"
                              }`}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-5">
                      {pkg.economicsNote && (
                        <p
                          className={`m-0 border-t pt-5 text-[14px] leading-relaxed ${
                            isDark
                              ? "border-white/15 text-white/65"
                              : "border-black/10 text-[#6b7280]"
                          }`}
                        >
                          {pkg.economicsNote}
                        </p>
                      )}
                      <a
                        href={`#${CREATOR_BOOKING_ANCHOR}`}
                        className={`w-full px-5 ${
                          isDark ? sharpButtonOnDarkClass : sharpButtonClass
                        }`}
                      >
                        {pkg.ctaLabel}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Client-facing operating standards */}
            <div className="mt-10 grid grid-cols-1 border-l border-t border-black/10 bg-white md:grid-cols-3">
              {SCOPE_NOTES.map((note) => (
                <div
                  key={note.title}
                  className="border-b border-r border-black/10 p-6"
                >
                  <p className="m-0 text-[14px] font-semibold text-[#111111]">
                    {note.title}
                  </p>
                  <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#4b5563]">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Bottom CTA + Inline Booking */}
        <CreatorBookingSection />
      </main>

      <RedesignFooter />
    </div>
  );
}

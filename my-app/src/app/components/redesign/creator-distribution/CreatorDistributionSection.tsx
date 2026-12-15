"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import {
  FLAGSHIP_VIDEO_PATH,
  FLAGSHIP_VIDEO_PROOF_LINE,
  FLAGSHIP_VIDEO_THUMBNAIL,
} from "@/app/videos/featured-video";
import { trackCtaClick } from "@/lib/analytics";
import { sharpButtonClass } from "../sharp-button";
import {
  CREATOR_BOOKING_ANCHOR,
  CREATOR_DISTRIBUTION_ROUTE,
  EDITORIAL_SERIF_FONT,
  formatPercent,
  formatWhole,
  PILOT_SNAPSHOT,
  PLATFORMS,
} from "./creator-distribution-data";

export default function CreatorDistributionSection() {
  const likeRate = formatPercent(
    PILOT_SNAPSHOT.totalLikes,
    PILOT_SNAPSHOT.totalViews,
  );
  const engagementRate = formatPercent(
    PILOT_SNAPSHOT.totalEngagements,
    PILOT_SNAPSHOT.totalViews,
  );

  return (
    <section
      id="creator-distribution"
      aria-labelledby="creator-distribution-home-heading"
      data-screen-label="Creator Distribution"
      className="border-t border-black/10 bg-white px-6 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-stretch gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left: Offer positioning & actions */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              OnCode Automation Services (Creator Edition)
            </p>
            <h2
              id="creator-distribution-home-heading"
              className="text-[#111111]"
              style={{
                fontSize: "clamp(34px, 4.5vw, 52px)",
                fontWeight: 300,
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                margin: "0 0 20px",
              }}
            >
              Turn your long-form archive into a daily distribution engine.
            </h2>
            <p
              className="max-w-[580px] text-[#4b5563]"
              style={{
                fontSize: 17,
                lineHeight: 1.65,
                margin: "0 0 24px",
                textWrap: "pretty",
              }}
            >
              Built for established creators, podcasters, speakers, and founders
              with hours of video already online. OnCode builds and runs your
              automated short-form clipping pipeline with built-in A/B testing
              and monthly analytics, starting at{" "}
              <strong className="font-semibold text-[#111111]">
                $1,000/month
              </strong>
              . No extra filming required.
            </p>

            <div className="flex flex-wrap gap-2 border-y border-black/10 py-4">
              {PLATFORMS.map((platform) => (
                <span
                  key={platform}
                  className="border border-black/15 bg-[#fafafa] px-3 py-1.5 text-[13px] font-medium text-[#111111]"
                >
                  {platform}
                </span>
              ))}
              <span className="inline-flex items-center px-1 text-[13px] text-[#6b7280]">
                Dedicated clip channels, daily automated drops
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={CREATOR_DISTRIBUTION_ROUTE}
              onClick={() =>
                trackCtaClick("creator_home_explore", { source: "home_band" })
              }
              className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 ease-out hover:bg-[#262626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Explore Creator Distribution
            </Link>
            <a
              href={`${CREATOR_DISTRIBUTION_ROUTE}#${CREATOR_BOOKING_ANCHOR}`}
              onClick={() =>
                trackCtaClick("creator_home_book", { source: "home_band" })
              }
              className={`px-5 ${sharpButtonClass}`}
            >
              Book a 15-Minute Audit
            </a>
          </div>
        </div>

        {/* Right: Compact dark pilot receipt */}
        <aside
          aria-label="Automated pilot snapshot"
          className="flex flex-col justify-between bg-[#0a0a0a] p-8 text-white sm:p-9"
        >
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-[12px] font-medium uppercase tracking-[0.12em] text-white/60">
              <span>Automated Pilot</span>
              <span>$0 Ad Spend</span>
            </div>

            <div className="border-b border-white/15 py-7">
              <p
                className="m-0 font-light tabular-nums tracking-[-0.04em] text-white"
                style={{ fontSize: "clamp(48px, 6vw, 68px)", lineHeight: 0.96 }}
              >
                {formatWhole(PILOT_SNAPSHOT.totalViews)}
              </p>
              <p className="mt-2.5 text-[14px] text-white/75">
                Organic views from a brand-new 0-follower clip channel
              </p>
            </div>

            <dl className="grid grid-cols-2 border-b border-white/15">
              <div className="border-b border-r border-white/15 py-4 pr-4">
                <dt className="text-[12px] text-white/60">Like rate</dt>
                <dd className="m-0 mt-1 text-[24px] font-light tabular-nums tracking-[-0.02em] text-white">
                  {likeRate}
                </dd>
              </div>
              <div className="border-b border-white/15 py-4 pl-4">
                <dt className="text-[12px] text-white/60">Engagement rate</dt>
                <dd className="m-0 mt-1 text-[24px] font-light tabular-nums tracking-[-0.02em] text-white">
                  {engagementRate}
                </dd>
              </div>
              <div className="border-r border-white/15 py-4 pr-4">
                <dt className="text-[12px] text-white/60">Clips published</dt>
                <dd className="m-0 mt-1 text-[24px] font-light tabular-nums tracking-[-0.02em] text-white">
                  {formatWhole(PILOT_SNAPSHOT.clipsPublished)}
                </dd>
              </div>
              <div className="py-4 pl-4">
                <dt className="text-[12px] text-white/60">New followers</dt>
                <dd className="m-0 mt-1 text-[24px] font-light tabular-nums tracking-[-0.02em] text-white">
                  {formatWhole(PILOT_SNAPSHOT.newFollowers)}
                </dd>
              </div>
            </dl>
          </div>

          <p
            className="mt-5 text-[14px] italic text-white/65"
            style={{ fontFamily: EDITORIAL_SERIF_FONT }}
          >
            Snapshot from {PILOT_SNAPSHOT.dateRange}. Organic short-form
            distribution only.
          </p>

          <Link
            href={FLAGSHIP_VIDEO_PATH}
            onClick={() =>
              trackCtaClick("creator_home_video", { source: "home_band" })
            }
            className="group mt-6 flex items-center gap-4 border border-white/20 p-3 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="relative block aspect-video w-[112px] shrink-0 overflow-hidden border border-white/15 bg-black">
              <Image
                src={FLAGSHIP_VIDEO_THUMBNAIL}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center bg-black/25"
              >
                <Play className="h-6 w-6 fill-white text-white" />
              </span>
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-white/60">
                Watch the video
              </span>
              <span className="mt-1 block text-[15px] font-medium leading-snug text-white">
                {FLAGSHIP_VIDEO_PROOF_LINE}
              </span>
            </span>
          </Link>
        </aside>
      </div>
    </section>
  );
}

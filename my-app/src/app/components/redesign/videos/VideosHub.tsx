import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { SERVICES_AS_SOFTWARE_DEFINITION } from "@/app/videos/definitions";
import {
  formatDisplayDate,
  formatDuration,
  formatDurationWords,
  videoPath,
  type VideoRecord,
} from "@/app/videos/videos";
import RedesignNav from "../RedesignNav";
import RedesignFooter from "../RedesignFooter";
import { sharpButtonClass } from "../sharp-button";

const primaryButtonClass =
  "inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 ease-out hover:bg-[#262626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export default function VideosHub({ videos }: { videos: VideoRecord[] }) {
  const [featured, ...rest] = videos;

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <RedesignNav variant="inner" />

      <main className="pt-28">
        <section
          aria-labelledby="videos-hub-title"
          data-screen-label="Videos Hub Hero"
          className="px-6 pb-14 pt-8 sm:pt-12"
        >
          <div className="mx-auto max-w-[1000px]">
            <p className="mb-5 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
              OnCode Videos
            </p>
            <h1
              id="videos-hub-title"
              className="max-w-[18ch] text-[#111111]"
              style={{
                fontSize: "clamp(38px, 5.4vw, 62px)",
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                margin: "0 0 22px",
              }}
            >
              Watch how AI agents do the work.
            </h1>
            <p
              className="m-0 max-w-[66ch] text-[#4b5563]"
              style={{
                fontSize: 18,
                lineHeight: 1.65,
                textWrap: "pretty",
              }}
            >
              OnCode is a US AI and custom software agency. We build websites,
              web applications, custom software, and AI agent workflows for
              businesses with real operations, and we manage what we ship after
              launch. These videos walk through the strategies, tools, and
              lessons behind that work.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 border border-black/10 bg-[#fafafa] p-6 sm:grid-cols-[280px_1fr] sm:p-8">
              <h2
                className="m-0 text-[#111]"
                style={{
                  fontSize: 22,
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

        {featured && (
          <section
            aria-labelledby="videos-featured-heading"
            data-screen-label="Videos Hub Featured"
            className="border-t border-black/10 px-6 py-16 sm:py-20"
          >
            <div className="mx-auto max-w-[1000px]">
              <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
                Latest video
              </p>
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                <Link
                  href={videoPath(featured.slug)}
                  aria-label={`Watch ${featured.h1}`}
                  className="group relative block aspect-video overflow-hidden border border-black/10 bg-[#0a0a0a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                >
                  <Image
                    src={featured.thumbnail.src}
                    alt={featured.thumbnail.alt}
                    fill
                    priority
                    sizes="(min-width: 1040px) 520px, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-black/20 transition-colors duration-200 group-hover:bg-black/30"
                  />
                  <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white text-black shadow-[0_4px_24px_rgba(0,0,0,0.25)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
                  </span>
                  <span className="pointer-events-none absolute bottom-3 right-3 border border-white/20 bg-black/80 px-2 py-1 text-[12px] font-medium tabular-nums text-white">
                    {formatDuration(featured.durationSeconds)}
                  </span>
                </Link>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {featured.topics.map((topic) => (
                      <span
                        key={topic}
                        className="border border-black/10 bg-[#fafafa] px-2.5 py-1 text-[12px] font-medium text-[#4b5563]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <h2
                    id="videos-featured-heading"
                    className="text-[#111]"
                    style={{
                      fontSize: "clamp(28px, 3.4vw, 40px)",
                      fontWeight: 300,
                      lineHeight: 1.1,
                      letterSpacing: "-0.025em",
                      margin: "18px 0 14px",
                    }}
                  >
                    <Link
                      href={videoPath(featured.slug)}
                      className="underline-offset-4 hover:underline"
                    >
                      {featured.h1}
                    </Link>
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-[#6b7280]">
                    <span>Sydney Sanders</span>
                    <span aria-hidden>·</span>
                    <time dateTime={featured.publishedAt}>
                      {formatDisplayDate(featured.publishedAt)}
                    </time>
                    <span aria-hidden>·</span>
                    <span>{formatDurationWords(featured.durationSeconds)}</span>
                  </div>
                  <p className="m-0 mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-[#4b5563]">
                    {featured.tldr}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={videoPath(featured.slug)}
                      className={primaryButtonClass}
                    >
                      Watch the video
                    </Link>
                    <a
                      href={`https://www.youtube.com/watch?v=${featured.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-5 ${sharpButtonClass}`}
                    >
                      Watch on YouTube <ArrowRight size={13} aria-hidden />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {rest.length > 0 && (
          <section
            aria-labelledby="videos-more-heading"
            data-screen-label="Videos Hub More"
            className="border-t border-black/10 bg-[#fafafa] px-6 py-16 sm:py-20"
          >
            <div className="mx-auto max-w-[1000px]">
              <h2
                id="videos-more-heading"
                style={{
                  fontSize: "clamp(28px, 3.4vw, 40px)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  margin: "0 0 24px",
                }}
              >
                More videos
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {rest.map((video) => (
                  <Link
                    key={video.slug}
                    href={videoPath(video.slug)}
                    className="group border border-black/10 bg-white p-5 transition-colors duration-200 hover:bg-[#f5f5f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    <p className="m-0 text-[13px] text-[#6b7280]">
                      {formatDisplayDate(video.publishedAt)} ·{" "}
                      {formatDuration(video.durationSeconds)}
                    </p>
                    <h3
                      className="text-[#111]"
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        lineHeight: 1.3,
                        letterSpacing: "-0.015em",
                        margin: "8px 0",
                      }}
                    >
                      {video.h1}
                    </h3>
                    <p className="m-0 text-[15px] leading-relaxed text-[#4b5563]">
                      {video.tldr}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {videos.length === 0 && (
          <section className="border-t border-black/10 px-6 py-16">
            <div className="mx-auto max-w-[1000px]">
              <p className="m-0 text-[16px] text-[#4b5563]">
                Videos are on the way.
              </p>
            </div>
          </section>
        )}
      </main>

      <RedesignFooter />
    </div>
  );
}

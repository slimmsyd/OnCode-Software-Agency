"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import {
  parseSeekSeconds,
  VIDEO_SEEK_EVENT,
} from "@/app/videos/featured-video";
import { trackOutboundClick, trackVideoPlay } from "@/lib/analytics";

interface VideoFacadeProps {
  youtubeId: string;
  slug: string;
  title: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  durationLabel: string;
  source?: string;
  playerId?: string;
  className?: string;
}

type SeekDetail = { seconds: number };

export default function VideoFacade({
  youtubeId,
  slug,
  title,
  thumbnailSrc,
  thumbnailAlt,
  durationLabel,
  source = "video_page",
  playerId = "video-player",
  className = "",
}: VideoFacadeProps) {
  const [startSeconds, setStartSeconds] = useState<number | null>(null);

  useEffect(() => {
    const initial = parseSeekSeconds(
      new URLSearchParams(window.location.search).get("t"),
    );
    if (initial !== null) setStartSeconds(initial);

    const handleSeek = (event: Event) => {
      const seconds = (event as CustomEvent<SeekDetail>).detail?.seconds;
      if (typeof seconds !== "number" || !Number.isFinite(seconds)) return;
      const safeSeconds = Math.max(0, Math.floor(seconds));
      setStartSeconds(safeSeconds);
      const url = new URL(window.location.href);
      url.searchParams.set("t", String(safeSeconds));
      window.history.replaceState(
        null,
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    };

    window.addEventListener(VIDEO_SEEK_EVENT, handleSeek);
    return () => window.removeEventListener(VIDEO_SEEK_EVENT, handleSeek);
  }, []);

  function handlePlay() {
    trackVideoPlay(slug, source);
    setStartSeconds(0);
  }

  const isPlaying = startSeconds !== null;
  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;

  return (
    <div id={playerId} className={className}>
      <div className="relative aspect-video w-full overflow-hidden border border-black/10 bg-[#0a0a0a]">
        {isPlaying ? (
          <iframe
            key={startSeconds}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&start=${startSeconds}`}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
          >
            <Image
              src={thumbnailSrc}
              alt={thumbnailAlt}
              fill
              priority
              sizes="(min-width: 1040px) 1000px, 100vw"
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
              {durationLabel}
            </span>
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#6b7280]">
        <span>Plays from YouTube when you press play.</span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackOutboundClick(watchUrl, "Watch on YouTube", {
              source,
              video_slug: slug,
            })
          }
          className="inline-flex items-center gap-1 font-medium text-[#111] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Watch on YouTube <ExternalLink size={13} aria-hidden />
        </a>
      </div>
    </div>
  );
}

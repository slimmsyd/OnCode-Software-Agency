"use client";

import type { MouseEvent } from "react";
import { VIDEO_SEEK_EVENT } from "@/app/videos/featured-video";
import type { VideoChapter } from "@/app/videos/videos";
import { trackVideoChapter } from "@/lib/analytics";

interface VideoChaptersProps {
  slug: string;
  chapters: VideoChapter[];
  playerId?: string;
}

function formatTimestamp(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function VideoChapters({
  slug,
  chapters,
  playerId = "video-player",
}: VideoChaptersProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>, seconds: number) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent(VIDEO_SEEK_EVENT, { detail: { seconds } }),
    );
    trackVideoChapter(slug, seconds);
    document
      .getElementById(playerId)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <ol className="grid list-none grid-cols-1 gap-0 border-t border-black/10 p-0 md:grid-cols-2 md:gap-x-10">
      {chapters.map((chapter) => (
        <li key={chapter.startSeconds} className="border-b border-black/10">
          <a
            href={`?t=${chapter.startSeconds}`}
            onClick={(event) => handleClick(event, chapter.startSeconds)}
            className="group grid grid-cols-[52px_1fr] gap-3 px-1 py-4 transition-colors duration-200 hover:bg-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
          >
            <span className="pt-0.5 text-[14px] font-medium tabular-nums text-[#6b7280] group-hover:text-[#111]">
              {formatTimestamp(chapter.startSeconds)}
            </span>
            <span>
              <span className="block text-[15px] font-medium leading-snug text-[#111]">
                {chapter.title}
              </span>
              <span className="mt-1 block text-[14px] leading-relaxed text-[#4b5563]">
                {chapter.summary}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

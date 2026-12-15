"use client";

import { useRef } from "react";
import { trackVideoTranscript } from "@/lib/analytics";

interface VideoTranscriptProps {
  slug: string;
  transcript: string;
}

export default function VideoTranscript({
  slug,
  transcript,
}: VideoTranscriptProps) {
  const tracked = useRef(false);
  const paragraphs = transcript.split(/\n\n+/).filter(Boolean);

  return (
    <details
      onToggle={(event) => {
        if (event.currentTarget.open && !tracked.current) {
          tracked.current = true;
          trackVideoTranscript(slug);
        }
      }}
      className="group border border-black/10 bg-white"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[14px] font-semibold uppercase tracking-[0.12em] text-[#111] transition-colors duration-200 hover:bg-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black [&::-webkit-details-marker]:hidden">
        <span>Read the full transcript</span>
        <span
          aria-hidden
          className="text-[18px] font-light leading-none text-[#6b7280] group-open:hidden"
        >
          +
        </span>
        <span
          aria-hidden
          className="hidden text-[18px] font-light leading-none text-[#6b7280] group-open:inline"
        >
          -
        </span>
      </summary>
      <div className="border-t border-black/10 px-5 py-6 sm:px-6">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="mb-4 max-w-[72ch] text-[16px] leading-[1.7] text-[#374151] last:mb-0"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </details>
  );
}

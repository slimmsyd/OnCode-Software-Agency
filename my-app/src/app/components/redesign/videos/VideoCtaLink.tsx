"use client";

import { sharpButtonClass, sharpButtonOnDarkClass } from "../sharp-button";
import { trackCtaClick, trackOutboundClick } from "@/lib/analytics";

type VideoCtaVariant = "primary" | "outline" | "onDarkPrimary" | "onDarkOutline";

interface VideoCtaLinkProps {
  href: string;
  label: string;
  slug: string;
  source: string;
  variant?: VideoCtaVariant;
}

const PRIMARY_CLASS =
  "inline-flex min-h-11 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 ease-out hover:bg-[#262626] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const ON_DARK_PRIMARY_CLASS =
  "inline-flex min-h-11 cursor-pointer items-center justify-center border border-white bg-white px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#111] transition-colors duration-200 ease-out hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function variantClass(variant: VideoCtaVariant): string {
  if (variant === "outline") return `px-5 ${sharpButtonClass}`;
  if (variant === "onDarkOutline") return `px-5 ${sharpButtonOnDarkClass}`;
  if (variant === "onDarkPrimary") return ON_DARK_PRIMARY_CLASS;
  return PRIMARY_CLASS;
}

export default function VideoCtaLink({
  href,
  label,
  slug,
  source,
  variant = "primary",
}: VideoCtaLinkProps) {
  const isExternal = /^https?:\/\//.test(href);

  function handleClick() {
    trackCtaClick("video_cta", {
      video_slug: slug,
      source,
      destination: href,
    });
    if (isExternal) {
      trackOutboundClick(href, label, { source, video_slug: slug });
    }
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={variantClass(variant)}
    >
      {label}
    </a>
  );
}

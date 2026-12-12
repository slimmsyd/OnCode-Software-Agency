"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { trackFormSubmit } from "@/lib/analytics";
import {
  BOOKING_REASSURANCES,
  CREATOR_BOOKING_ANCHOR,
  CREATOR_CAL_LINK,
  CREATOR_CAL_NAMESPACE,
  EDITORIAL_SERIF_FONT,
} from "./creator-distribution-data";

export default function CreatorBookingSection() {
  useEffect(() => {
    if (window.location.hash !== `#${CREATOR_BOOKING_ANCHOR}`) return;
    // Next.js client navigations ignore the hash, so scroll once the embed is mounted.
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(CREATOR_BOOKING_ANCHOR)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: CREATOR_CAL_NAMESPACE });
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          trackFormSubmit("cal_booking", { source: "creator_distribution" });
        },
      });
    })();
  }, []);

  return (
    <section
      id={CREATOR_BOOKING_ANCHOR}
      aria-labelledby="creator-booking-heading"
      data-screen-label="Creator Distribution Booking"
      className="border-t border-black/10 bg-white px-6 py-24 sm:py-28"
      style={{ scrollMarginTop: 96 }}
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-start gap-x-14 gap-y-12 min-[920px]:grid-cols-[380px_1fr]">
        <div className="pt-2">
          <p className="mb-4 text-[13px] font-medium tracking-[0.04em] text-[#6b7280]">
            15-Minute Distribution Audit
          </p>
          <h2
            id="creator-booking-heading"
            className="text-[#111111]"
            style={{
              margin: "0 0 18px",
              fontSize: "clamp(34px, 4vw, 48px)",
              fontWeight: 300,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
            }}
          >
            Put your best moments on autopilot.
          </h2>
          <p
            className="text-[#4b5563]"
            style={{
              margin: "0 0 28px",
              fontSize: 17,
              fontWeight: 400,
              lineHeight: 1.65,
              textWrap: "pretty",
            }}
          >
            You already did the hard part by creating the content. Let OnCode
            build the system that puts it in front of hundreds of thousands of
            new people every month.
          </p>

          <div className="flex flex-col gap-3.5 border-t border-black/10 pt-6">
            {BOOKING_REASSURANCES.map((item) => (
              <p
                key={item}
                className="m-0 border-l-2 border-[#111111] pl-3.5 text-[15px] leading-relaxed text-[#4b5563]"
              >
                {item}
              </p>
            ))}
          </div>

          <p
            className="mt-7 text-[16px] italic text-[#6b7280]"
            style={{ fontFamily: EDITORIAL_SERIF_FONT }}
          >
            Start your creator distribution pipeline, zero extra filming.
          </p>
        </div>

        {/* Reserved height prevents cumulative layout shift while Cal.com hydrates */}
        <div className="min-h-[640px] overflow-hidden border border-black/15 bg-white">
          <Cal
            namespace={CREATOR_CAL_NAMESPACE}
            calLink={CREATOR_CAL_LINK}
            style={{ width: "100%", height: "100%", minHeight: "640px" }}
            config={{ layout: "month_view", theme: "light" }}
          />
        </div>
      </div>
    </section>
  );
}

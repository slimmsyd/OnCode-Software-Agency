"use client";

import { useState } from "react";
import { trackCtaClick } from "@/lib/analytics";
import {
  buildPilotHeroFigure,
  buildPilotMetrics,
  EDITORIAL_SERIF_FONT,
  PILOT_SNAPSHOT,
  type TelemetryMode,
} from "./creator-distribution-data";

const TOGGLE_OPTIONS: readonly { id: TelemetryMode; label: string }[] = [
  { id: "totals", label: "26-Day Totals" },
  { id: "per_clip", label: "Per-Clip Averages" },
];

export default function PilotTelemetryLedger() {
  const [mode, setMode] = useState<TelemetryMode>("totals");

  const heroFigure = buildPilotHeroFigure(mode);
  const metrics = buildPilotMetrics(mode);

  function handleSelectMode(nextMode: TelemetryMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    trackCtaClick("creator_pilot_toggle", { mode: nextMode });
  }

  return (
    <section
      id="pilot-proof"
      aria-labelledby="pilot-proof-heading"
      data-screen-label="Creator Distribution Pilot Proof"
      className="border-y border-white/15 bg-[#0a0a0a] px-6 py-24 text-white sm:py-28"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[13px] font-medium tracking-[0.06em] text-white/60">
              Verified 26-day automated pilot
            </p>
            <h2
              id="pilot-proof-heading"
              className="text-white"
              style={{
                fontSize: "clamp(32px, 4.5vw, 48px)",
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                margin: 0,
              }}
            >
              Zero followers. Zero ad spend.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Pilot telemetry view"
            className="inline-flex self-start border border-white/25 bg-[#0a0a0a] md:self-auto"
          >
            {TOGGLE_OPTIONS.map((option) => {
              const isActive = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectMode(option.id)}
                  className={`min-h-11 cursor-pointer px-4 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    isActive
                      ? "bg-white text-[#0a0a0a]"
                      : "bg-transparent text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* The page's single bold centerpiece: oversized organic view readout */}
        <div
          aria-live="polite"
          className="grid grid-cols-1 gap-8 border-b border-white/15 py-12 md:grid-cols-[1.2fr_1fr] md:items-end"
        >
          <div>
            <p
              className="m-0 font-light tabular-nums tracking-[-0.04em] text-white"
              style={{
                fontSize: "clamp(64px, 11vw, 120px)",
                lineHeight: 0.94,
              }}
            >
              {heroFigure.value}
            </p>
            <p className="mt-4 text-[18px] font-medium text-white/90">
              {heroFigure.unitLabel}
            </p>
          </div>

          <div className="flex flex-col gap-3 md:items-end md:text-right">
            <p className="m-0 max-w-[38ch] text-[15px] leading-relaxed text-white/75">
              {heroFigure.contextLine}.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[13px] tabular-nums text-white/60 md:justify-end">
              <span>Starting followers: {PILOT_SNAPSHOT.startingFollowers}</span>
              <span>Paid ad spend: ${PILOT_SNAPSHOT.adSpendUsd}</span>
              <span>Window: {PILOT_SNAPSHOT.days} days</span>
            </div>
          </div>
        </div>

        {/* Six-cell hairline telemetry ledger */}
        <dl className="grid grid-cols-1 border-l border-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((cell) => (
            <div
              key={cell.id}
              className="flex flex-col justify-between gap-3 border-b border-r border-white/15 p-6 transition-colors duration-200 ease-out hover:bg-white/[0.03] sm:p-7"
            >
              <dt className="text-[13px] font-medium tracking-[0.02em] text-white/65">
                {cell.label}
              </dt>
              <dd
                className="m-0 font-light tabular-nums tracking-[-0.03em] text-white"
                style={{ fontSize: "clamp(32px, 3.6vw, 44px)", lineHeight: 1.05 }}
              >
                {cell.value}
              </dd>
              <p className="m-0 text-[13px] leading-snug text-white/65">
                {cell.detail}
              </p>
            </div>
          ))}
        </dl>

        <p
          className="mt-8 text-[16px] italic text-white/65"
          style={{ fontFamily: EDITORIAL_SERIF_FONT }}
        >
          Snapshot from {PILOT_SNAPSHOT.dateRange}. Organic short-form
          distribution only.
        </p>
      </div>
    </section>
  );
}

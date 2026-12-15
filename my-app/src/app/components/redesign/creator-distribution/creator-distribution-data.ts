import { SITE_URL } from "../../../lib/seo";

/** Single source of truth for the OnCode Creator Distribution offer. */

export const CREATOR_DISTRIBUTION_ROUTE = "/creator-distribution";
export const CREATOR_BOOKING_ANCHOR = "book-audit";

/** Swap this single constant once a dedicated 15-minute Cal.com event is live. */
export const CREATOR_CAL_LINK = "oncode-software-kuxhkk/30min";
export const CREATOR_CAL_NAMESPACE = "creator-distribution-audit";

export const EDITORIAL_SERIF_FONT =
  "'Newsreader', Georgia, 'Times New Roman', serif";

export type TelemetryMode = "totals" | "per_clip";

export interface PilotSnapshot {
  readonly days: number;
  readonly dateRange: string;
  readonly startingFollowers: number;
  readonly adSpendUsd: number;
  readonly totalViews: number;
  readonly totalLikes: number;
  readonly totalEngagements: number;
  readonly totalShares: number;
  readonly totalComments: number;
  readonly newFollowers: number;
  readonly clipsPublished: number;
}

export interface PilotMetricCell {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

export interface ProblemColumn {
  readonly heading: string;
  readonly body: string;
}

export interface PipelineStage {
  readonly num: string;
  readonly title: string;
  readonly summary: string;
}

export interface CreatorPackage {
  readonly id: string;
  readonly tierLabel: string;
  readonly name: string;
  readonly priceRange: string;
  readonly audienceNote: string;
  readonly highlights: readonly string[];
  readonly economicsNote?: string;
  readonly ctaLabel: string;
  readonly emphasized: boolean;
}

export interface ScopeNote {
  readonly title: string;
  readonly detail: string;
}

export const PLATFORMS = [
  "TikTok",
  "Instagram Reels",
  "YouTube Shorts",
] as const;

export const PILOT_SNAPSHOT: PilotSnapshot = {
  days: 26,
  dateRange: "Nov 16 to Dec 11, 2026",
  startingFollowers: 0,
  adSpendUsd: 0,
  totalViews: 202671,
  totalLikes: 25349,
  totalEngagements: 29255,
  totalShares: 2105,
  totalComments: 1801,
  newFollowers: 868,
  clipsPublished: 98,
};

export function formatWhole(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

/** Single canonical stat wording used across pages, FAQs, and cross-posts. */
export const PILOT_STAT_LINE = `In a ${PILOT_SNAPSHOT.days}-day pilot, a brand-new clip channel with ${PILOT_SNAPSHOT.startingFollowers} followers and $${PILOT_SNAPSHOT.adSpendUsd} ad spend earned ${formatWhole(PILOT_SNAPSHOT.totalViews)} organic views.`;

export function formatOneDecimal(value: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

export function formatPercent(numerator: number, denominator: number): string {
  if (denominator <= 0) return "0.0%";
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

export function buildPilotHeroFigure(mode: TelemetryMode): {
  value: string;
  unitLabel: string;
  contextLine: string;
} {
  const { totalViews, clipsPublished, days } = PILOT_SNAPSHOT;
  if (mode === "per_clip") {
    return {
      value: formatWhole(totalViews / clipsPublished),
      unitLabel: "average organic views per clip",
      contextLine: `Across ${clipsPublished} clips published over ${days} days from a brand-new channel`,
    };
  }
  return {
    value: formatWhole(totalViews),
    unitLabel: "organic views in 26 days",
    contextLine:
      "Brand-new clip channel starting at 0 followers with $0 in ad spend",
  };
}

export function buildPilotMetrics(mode: TelemetryMode): PilotMetricCell[] {
  const s = PILOT_SNAPSHOT;
  const likeRate = formatPercent(s.totalLikes, s.totalViews);
  const engagementRate = formatPercent(s.totalEngagements, s.totalViews);

  if (mode === "per_clip") {
    return [
      {
        id: "likes",
        label: "Likes per clip",
        value: formatWhole(s.totalLikes / s.clipsPublished),
        detail: `${likeRate} like rate (roughly 1 in 8 viewers)`,
      },
      {
        id: "engagements",
        label: "Engagements per clip",
        value: formatWhole(s.totalEngagements / s.clipsPublished),
        detail: `${engagementRate} across likes, comments, and shares`,
      },
      {
        id: "shares",
        label: "Shares per clip",
        value: formatOneDecimal(s.totalShares / s.clipsPublished),
        detail: `${formatWhole(s.totalShares)} total organic shares`,
      },
      {
        id: "comments",
        label: "Comments per clip",
        value: formatOneDecimal(s.totalComments / s.clipsPublished),
        detail: `${formatWhole(s.totalComments)} total comments`,
      },
      {
        id: "followers",
        label: "Followers per clip",
        value: formatOneDecimal(s.newFollowers / s.clipsPublished),
        detail: `${formatWhole(s.newFollowers)} net new followers & subscribers`,
      },
      {
        id: "cadence",
        label: "Publishing cadence",
        value: `${formatOneDecimal(s.clipsPublished / s.days)} / day`,
        detail: `${s.clipsPublished} clips shipped across ${s.days} days`,
      },
    ];
  }

  return [
    {
      id: "likes",
      label: "Total likes",
      value: formatWhole(s.totalLikes),
      detail: `${likeRate} like rate (roughly 1 in 8 viewers)`,
    },
    {
      id: "engagements",
      label: "Total engagements",
      value: formatWhole(s.totalEngagements),
      detail: `${engagementRate} across likes, comments, and shares`,
    },
    {
      id: "shares",
      label: "Total shares",
      value: formatWhole(s.totalShares),
      detail: "Organic peer-to-peer distribution",
    },
    {
      id: "comments",
      label: "Total comments",
      value: formatWhole(s.totalComments),
      detail: "Direct audience conversation per drop",
    },
    {
      id: "followers",
      label: "New followers & subscribers",
      value: formatWhole(s.newFollowers),
      detail: "Net growth from a 0-follower start",
    },
    {
      id: "clips",
      label: "Clips published",
      value: formatWhole(s.clipsPublished),
      detail: "Automated extraction, formatting, and scheduling",
    },
  ];
}

export const PROBLEM_COLUMNS: readonly ProblemColumn[] = [
  {
    heading: "Your best moments are buried in two-hour files.",
    body: "You already have hundreds or thousands of hours of high-value podcasts, livestreams, interviews, and keynotes sitting online. Most people will never sit through a full two-hour video, and your main social accounts cannot catch every algorithm wave on their own.",
  },
  {
    heading: "Managing freelance video editors does not scale.",
    body: "Hiring, briefing, and chasing freelance editors is slow, inconsistent, and expensive. Leaving your archive untouched means leaving millions of impressions and new audience discovery on the table every month.",
  },
];

export const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    num: "01",
    title: "Archive-to-Clip Extraction",
    summary:
      "We pull the sharpest 15 to 60 second moments from your existing long-form links: podcasts, livestreams, interviews, and talks. Zero extra filming required.",
  },
  {
    num: "02",
    title: "Clean, Consistent Formatting",
    summary:
      "Branded vertical framing, readable captions, and platform-ready titles tuned for retention across every upload.",
  },
  {
    num: "03",
    title: "Automated Multi-Platform Publishing",
    summary:
      "Hands-off daily scheduling across TikTok, Instagram Reels, and YouTube Shorts on dedicated clip channels, keeping your main page clean.",
  },
  {
    num: "04",
    title: "Built-In A/B Testing & Optimization",
    summary:
      "We do not post and guess. We actively A/B test hooks, opening frames, caption styles, clip angles, and posting windows, then double down on what wins views, likes, and shares.",
  },
  {
    num: "05",
    title: "Analytics & Monthly Performance Reporting",
    summary:
      "Clear monthly reporting on total views, engagement rate, follower growth, and top-performing themes so you know exactly what resonates and what to scale next.",
  },
];

export const CREATOR_PACKAGES: readonly CreatorPackage[] = [
  {
    id: "creator-autopilot",
    tierLabel: "Core Retainer",
    name: "Creator Autopilot",
    priceRange: "$1,000 to $1,200 / month",
    audienceNote:
      "Best for established creators who want consistent daily distribution at a fraction of the cost of an in-house editor.",
    highlights: [
      "30 to 60 short-form clips per month pulled from your existing long-form links",
      "Multi-platform automated posting across TikTok, Instagram Reels, and YouTube Shorts (90 to 180 total posts/month)",
      "Standardized branded caption template tuned for watch time",
      "Ongoing A/B testing on hooks, captions, and posting times",
      "Monthly totals & insights report showing what won and what to scale next",
      "Zero filming required: share your YouTube, podcast, or livestream links and we handle the rest",
    ],
    economicsNote:
      "Unit economics: roughly $17 to $33 per clip across all three platforms, completely hands-off.",
    ctaLabel: "Book a 15-Minute Distribution Audit",
    emphasized: false,
  },
  {
    id: "multi-channel-growth",
    tierLabel: "Scale Tier",
    name: "Multi-Channel Growth & Funnel",
    priceRange: "$2,000 to $2,500 / month",
    audienceNote:
      "Best for creators and media brands scaling multiple clip pages or driving direct traffic to offers, events, and communities.",
    highlights: [
      "Everything included in Creator Autopilot",
      "Multiple dedicated clip channels segmented by topic, region, or niche angle",
      "Structured A/B testing sprints across competing hooks, formats, and clip lengths",
      "Tracked bio links & conversion analytics routed to your newsletter, store, events, or main channel",
      "Priority turnaround for timely interviews, viral moments, and live appearances",
    ],
    economicsNote:
      "Built for teams turning short-form reach into measurable clicks, subscribers, and ticket or offer demand.",
    ctaLabel: "Start Your Creator Distribution Pipeline",
    emphasized: true,
  },
];

export const SCOPE_NOTES: readonly ScopeNote[] = [
  {
    title: "Rights & permission",
    detail:
      "OnCode only clips content you own or hold explicit distribution rights to.",
  },
  {
    title: "Standardized base workflow",
    detail:
      "Creator Autopilot runs on one approved visual and caption template with automated scheduling. Custom edits, raw camera-roll footage, or bespoke motion graphics belong in the Scale Tier or a custom scope.",
  },
  {
    title: "100% organic proof",
    detail:
      "Every metric on this page reflects organic short-form distribution with $0 in paid ad spend.",
  },
];

export const BOOKING_REASSURANCES = [
  "Share one or two long-form links before or during the call.",
  "We map your clip cadence, channel structure, and first A/B tests.",
  "Leave with a concrete distribution plan, whether or not we build it.",
] as const;

export function buildCreatorDistributionSchema(): Record<string, unknown> {
  const pageUrl = `${SITE_URL}${CREATOR_DISTRIBUTION_ROUTE}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "OnCode Creator Distribution: Automated Clipping & A/B Testing",
        serviceType: "Automated short-form video clipping and distribution",
        description:
          "OnCode builds and runs automated short-form clipping pipelines across TikTok, Instagram Reels, and YouTube Shorts with built-in A/B testing and monthly analytics, starting at $1,000/month.",
        url: pageUrl,
        provider: { "@id": `${SITE_URL}/#organization` },
        audience: {
          "@type": "Audience",
          audienceType:
            "Established creators, podcasters, public speakers, thought leaders, and founders with long-form video archives",
        },
        offers: [
          {
            "@type": "Offer",
            name: "Creator Autopilot",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 1000,
              maxPrice: 1200,
              priceCurrency: "USD",
              unitText: "MONTH",
            },
          },
          {
            "@type": "Offer",
            name: "Multi-Channel Growth & Funnel",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 2000,
              maxPrice: 2500,
              priceCurrency: "USD",
              unitText: "MONTH",
            },
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Creator Distribution: Automated Clipping & A/B Testing | OnCode",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${pageUrl}#service` },
        inLanguage: "en-US",
      },
    ],
  };
}

import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import CreatorDistributionPage from "../components/redesign/creator-distribution/CreatorDistributionPage";
import {
  buildCreatorDistributionSchema,
  CREATOR_DISTRIBUTION_ROUTE,
} from "../components/redesign/creator-distribution/creator-distribution-data";
import { buildOpenGraph, OG_IMAGE, SITE_URL } from "../lib/seo";

const title = "Creator Distribution: Automated Clipping & A/B Testing";
const description =
  "Turn your long-form video archive into a daily distribution engine across TikTok, Instagram Reels, and YouTube Shorts with built-in A/B testing and analytics, starting at $1,000/month.";
const url = `${SITE_URL}${CREATOR_DISTRIBUTION_ROUTE}`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "creator clipping automation",
    "automated short-form video distribution",
    "podcast clipping service",
    "YouTube Shorts automation",
    "TikTok clip channel automation",
    "Instagram Reels distribution",
    "short-form A/B testing",
    "OnCode",
  ],
  openGraph: buildOpenGraph({
    title: `${title} | OnCode`,
    description,
    url,
    images: [{ ...OG_IMAGE, alt: "OnCode Creator Distribution" }],
  }),
  twitter: {
    card: "summary_large_image",
    title: `${title} | OnCode`,
    description,
    images: [OG_IMAGE.url],
  },
  alternates: { canonical: url },
  robots: { index: true, follow: true },
};

export default function CreatorDistributionRoute() {
  return (
    <>
      <JsonLd data={buildCreatorDistributionSchema()} />
      <CreatorDistributionPage />
    </>
  );
}

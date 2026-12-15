import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import VideosHub from "../components/redesign/videos/VideosHub";
import { buildOpenGraph, OG_IMAGE, SITE_URL } from "../lib/seo";
import { buildVideosHubSchema } from "./videos-schema";
import { getPublishedVideos } from "./videos";

const title = "Videos";
const description =
  "Video walkthroughs from OnCode on AI agents, creator clipping, and Services as Software.";
const url = `${SITE_URL}/videos`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: buildOpenGraph({
    title: `Videos | OnCode`,
    description,
    url,
  }),
  twitter: {
    card: "summary_large_image",
    title: `Videos | OnCode`,
    description,
    images: [OG_IMAGE.url],
  },
};

export default function VideosPage() {
  const videos = getPublishedVideos();

  return (
    <>
      <JsonLd data={buildVideosHubSchema(videos)} />
      <VideosHub videos={videos} />
    </>
  );
}

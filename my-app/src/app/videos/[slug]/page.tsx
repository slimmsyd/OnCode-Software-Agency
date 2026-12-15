import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "../../components/JsonLd";
import VideoPage from "../../components/redesign/videos/VideoPage";
import { buildOpenGraph, SITE_URL } from "../../lib/seo";
import { buildVideoPageSchema } from "../videos-schema";
import {
  getPublishedVideoBySlug,
  getPublishedVideos,
  videoUrl,
} from "../videos";

interface VideoRouteProps {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getPublishedVideos().map((video) => ({ slug: video.slug }));
}

export function generateMetadata({ params }: VideoRouteProps): Metadata {
  const video = getPublishedVideoBySlug(params.slug);
  if (!video) return {};

  const pageUrl = videoUrl(video);
  const socialTitle = `${video.h1} | OnCode`;
  const imageUrl = `${SITE_URL}${video.thumbnail.ogSrc}`;

  return {
    title: video.h1,
    description: video.metaDescription,
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: buildOpenGraph({
      type: "video.other",
      title: socialTitle,
      description: video.metaDescription,
      url: pageUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: video.thumbnail.alt,
        },
      ],
    }),
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: video.metaDescription,
      images: [imageUrl],
    },
  };
}

export default function VideoRoute({ params }: VideoRouteProps) {
  const video = getPublishedVideoBySlug(params.slug);
  if (!video) notFound();

  return (
    <>
      <JsonLd data={buildVideoPageSchema(video)} />
      <VideoPage video={video} />
    </>
  );
}

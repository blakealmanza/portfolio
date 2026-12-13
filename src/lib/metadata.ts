import type { Metadata } from "next";
import { site } from "@/config/site";

const image = { width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

/**
 * A page's title and description, for search results and for the preview shown when its link is shared. Next replaces
 * these fields whole on a page that sets them, so the shared image is named here too.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = site.url ? path : undefined;

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: site.name, title, description, url, images: { url: "/opengraph-image", ...image } },
    twitter: { card: "summary_large_image", title, description, images: { url: "/twitter-image", ...image } },
  };
}

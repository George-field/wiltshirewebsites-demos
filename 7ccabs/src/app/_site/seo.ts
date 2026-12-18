import type { Metadata } from "next";

const IMAGE = { url: "/og-image.jpg", width: 1200, height: 675, alt: "7C's Cabs private hire, North Wiltshire" };

// Full title/description/share-card set for one page. Next merges metadata shallowly,
// so every page passes its own openGraph + twitter blocks rather than inheriting them.
export function seo(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "7C's Cabs", locale: "en_GB", type: "website", images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE] },
  };
}

import type { Metadata } from "next";
import { siteName as defaultSiteName } from "@/lib/placeholder-content";

export const defaultDescription =
  "Sydney decking, pergolas, and outdoor living by Valour Construction. Book a site measure and get a clear quote before work starts.";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export function absoluteUrl(path = ""): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized === "/" ? "" : normalized}`;
}

export function buildPageMetadata({
  title,
  description = defaultDescription,
  path,
  image,
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = path ? absoluteUrl(path) : siteUrl;
  const ogImage = image ?? absoluteUrl("/brand/lockup-cropped.png");

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: defaultSiteName,
      locale: "en_AU",
      type: "website",
      images: [{ url: ogImage, alt: title, width: 718, height: 632 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildTitle(pageTitle: string, businessName: string): string {
  return `${pageTitle} | ${businessName}`;
}

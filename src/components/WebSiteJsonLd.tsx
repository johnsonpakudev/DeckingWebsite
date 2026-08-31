import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export async function WebSiteJsonLd() {
  const { siteName, siteTagline } = await getSiteSettings();

  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl()}/#website`,
    name: siteName,
    description: siteTagline,
    url: absoluteUrl(),
    inLanguage: "en-AU",
    publisher: {
      "@id": `${absoluteUrl()}/#business`,
    },
  };

  return <JsonLd data={data} />;
}

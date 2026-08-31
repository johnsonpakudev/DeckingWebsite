import { JsonLd } from "@/components/JsonLd";
import { getSiteSettings } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export async function LocalBusinessJsonLd() {
  const { siteName, siteTagline, contactDetails } = await getSiteSettings();
  const phone = contactDetails.phone.replace(/\s/g, "");

  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${absoluteUrl()}/#business`,
    name: siteName,
    description: siteTagline,
    url: absoluteUrl(),
    telephone: phone,
    image: absoluteUrl("/brand/lockup-cropped.png"),
    logo: absoluteUrl("/brand/mark.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: contactDetails.address,
      addressLocality: "Sydney",
      addressRegion: "NSW",
      addressCountry: "AU",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: -33.8688,
        longitude: 151.2093,
      },
      geoRadius: "50000",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
    ],
    sameAs: [contactDetails.instagram],
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Decking and carpentry services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Decking" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carpentry" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Outdoor Living" } },
      ],
    },
  };

  return <JsonLd data={data} />;
}

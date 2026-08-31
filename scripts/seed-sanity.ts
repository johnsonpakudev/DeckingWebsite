/**
 * Seeds Sanity with the current site content from placeholder-content.ts.
 *
 * Prerequisites:
 * 1. Create a Sanity project at https://www.sanity.io/manage
 * 2. Copy .env.example → .env.local and set project ID + write token
 * 3. Invite Eugene as Editor on the Sanity project
 * 4. Run: npm run seed:sanity
 */
import { createClient } from "@sanity/client";
import {
  aboutPage,
  contactDetails,
  contactPage,
  galleryImages,
  galleryPage,
  home,
  quotePage,
  serviceTeasers,
  servicesPage,
  siteName,
  siteTagline,
} from "../src/lib/placeholder-content";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01";

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN in the environment.",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const documents = [
  {
    _id: "siteSettings",
    _type: "siteSettings",
    siteName,
    siteTagline,
    phone: contactDetails.phone,
    email: contactDetails.email,
    address: contactDetails.address,
    hours: contactDetails.hours,
    area: contactDetails.area,
    instagram: contactDetails.instagram,
    people: contactDetails.people,
  },
  {
    _id: "homePage",
    _type: "homePage",
    hero: { title: home.hero.title, blurb: home.hero.blurb },
    aboutTitle: home.about.title,
    aboutBlurb: home.about.blurb,
    servicesTitle: home.servicesIntro.title,
    servicesBlurb: home.servicesIntro.blurb,
    howItWorksTitle: home.howItWorks.title,
    howItWorksBlurb: home.howItWorks.blurb,
    howItWorksSteps: home.howItWorks.steps,
    galleryTitle: home.galleryIntro.title,
    galleryBlurb: home.galleryIntro.blurb,
    ctaTitle: home.cta.title,
    ctaBlurb: home.cta.blurb,
  },
  {
    _id: "aboutPage",
    _type: "aboutPage",
    hero: { title: aboutPage.hero.title, blurb: aboutPage.hero.blurb },
    sections: aboutPage.sections.map(({ title, body }) => ({ title, body })),
    ctaTitle: "Ready to use the backyard?",
    ctaBlurb: "Book a measure. We'll walk the site and send a quote you can compare.",
  },
  {
    _id: "servicesPage",
    _type: "simplePage",
    title: servicesPage.hero.title,
    blurb: servicesPage.hero.blurb,
  },
  {
    _id: "galleryPage",
    _type: "simplePage",
    title: galleryPage.hero.title,
    blurb: galleryPage.hero.blurb,
  },
  {
    _id: "contactPage",
    _type: "simplePage",
    title: contactPage.hero.title,
    blurb: contactPage.hero.blurb,
    bodyTitle: contactPage.about.title,
    bodyParagraphs: contactPage.about.body,
  },
  {
    _id: "quotePage",
    _type: "simplePage",
    title: quotePage.hero.title,
    blurb: quotePage.hero.blurb,
  },
  ...serviceTeasers.map((service, index) => ({
    _id: `service-${service.slug}`,
    _type: "service",
    title: service.title,
    slug: { _type: "slug", current: service.slug },
    blurb: service.blurb,
    intro: service.intro,
    badge: service.badge,
    badgeTone: service.badgeTone,
    sortOrder: index,
  })),
  ...galleryImages.map((image, index) => ({
    _id: `gallery-${index + 1}`,
    _type: "galleryImage",
    title: image.alt.slice(0, 48),
    staticSrc: image.src,
    sortOrder: index,
  })),
];

console.log(`Seeding ${documents.length} documents to ${projectId}/${dataset}...`);

try {
const transaction = client.transaction();
for (const doc of documents) {
  transaction.createOrReplace(doc as Parameters<typeof transaction.createOrReplace>[0]);
}

await transaction.commit();

console.log("Done. Open /studio to review content.");
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes("Insufficient permissions") || message.includes("403")) {
    console.error(
      "\nSync failed: your SANITY_API_WRITE_TOKEN needs Editor permissions.\n" +
        "In sanity.io/manage → API → Tokens, create a token with Create, Read, Update, and Delete.\n" +
        "Then update SANITY_API_WRITE_TOKEN in .env.local and run: npm run sync:sanity\n",
    );
  }
  throw error;
}

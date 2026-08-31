import { cache } from "react";
import {
  aboutPage as defaultAboutPage,
  contactDetails as defaultContactDetails,
  contactPage as defaultContactPage,
  galleryImages as defaultGalleryImages,
  galleryPage as defaultGalleryPage,
  home as defaultHome,
  quotePage as defaultQuotePage,
  serviceTeasers as defaultServiceTeasers,
  servicesPage as defaultServicesPage,
  siteName as defaultSiteName,
  siteTagline as defaultSiteTagline,
  type GalleryImage,
  type HeroCta,
  type PageImage,
  type ServiceTeaser,
  type TrustStep,
} from "@/lib/placeholder-content";
import { sanityFetch } from "@/sanity/client";
import { urlForImage } from "@/sanity/image";
import {
  aboutPageQuery,
  galleryQuery,
  homePageQuery,
  serviceBySlugQuery,
  servicesQuery,
  simplePageQuery,
  siteSettingsQuery,
} from "@/sanity/queries";
import type {
  SanityAboutPage,
  SanityGalleryImage,
  SanityHomePage,
  SanityImageField,
  SanityService,
  SanitySimplePage,
  SanitySiteSettings,
} from "@/sanity/types";

function resolveSanityImage(
  image: SanityImageField | null | undefined,
  fallback: PageImage,
  width = 1600,
): PageImage {
  const src = urlForImage(image, width);
  if (!src) return fallback;
  return {
    src,
    alt: image?.alt?.trim() || fallback.alt,
  };
}

function resolveGalleryImage(item: SanityGalleryImage, fallback: GalleryImage): GalleryImage {
  const src = item.staticSrc?.trim() || urlForImage(item.image, 1200);
  if (!src) return fallback;
  return {
    src,
    alt: item.image?.alt?.trim() || fallback.alt,
  };
}

function mapService(item: SanityService, fallback: ServiceTeaser): ServiceTeaser {
  return {
    slug: item.slug?.trim() || fallback.slug,
    title: item.title?.trim() || fallback.title,
    blurb: item.blurb?.trim() || fallback.blurb,
    intro: item.intro?.trim() || fallback.intro,
    badge: item.badge?.trim() || fallback.badge,
    badgeTone: item.badgeTone ?? fallback.badgeTone,
    image: resolveSanityImage(item.image, fallback.image, 1200),
  };
}

export const getSiteSettings = cache(async () => {
  const data = await sanityFetch<SanitySiteSettings>(siteSettingsQuery);

  if (!data) {
    return {
      siteName: defaultSiteName,
      siteTagline: defaultSiteTagline,
      contactDetails: defaultContactDetails,
    };
  }

  const people =
    data.people?.length && data.people.some((person) => person.name?.trim())
      ? data.people.map((person, index) => ({
          name: person.name?.trim() || defaultContactDetails.people[index]?.name || "Eugene",
          role: person.role?.trim() || defaultContactDetails.people[index]?.role || "Director",
          phone: person.phone?.trim() || data.phone?.trim() || defaultContactDetails.phone,
          email: person.email?.trim() ?? defaultContactDetails.people[index]?.email ?? "",
        }))
      : defaultContactDetails.people;

  return {
    siteName: data.siteName?.trim() || defaultSiteName,
    siteTagline: data.siteTagline?.trim() || defaultSiteTagline,
    contactDetails: {
      phone: data.phone?.trim() || defaultContactDetails.phone,
      email: data.email?.trim() ?? defaultContactDetails.email,
      address: data.address?.trim() || defaultContactDetails.address,
      hours: data.hours?.trim() || defaultContactDetails.hours,
      area: data.area?.trim() || defaultContactDetails.area,
      instagram: data.instagram?.trim() || defaultContactDetails.instagram,
      people,
    },
  };
});

export const getHomeContent = cache(async () => {
  const data = await sanityFetch<SanityHomePage>(homePageQuery);
  const home = defaultHome;

  if (!data) {
    return {
      home,
      serviceTeasers: defaultServiceTeasers,
      galleryPreviewImages: defaultGalleryImages.slice(0, 6),
    };
  }

  const heroImage = data.hero?.image
    ? resolveSanityImage(data.hero.image, home.hero.image)
    : home.hero.image;

  return {
    home: {
      hero: {
        title: data.hero?.title?.trim() || home.hero.title,
        blurb: data.hero?.blurb?.trim() || home.hero.blurb,
        image: heroImage,
        primaryCta: home.hero.primaryCta satisfies HeroCta,
        secondaryCta: home.hero.secondaryCta satisfies HeroCta,
      },
      about: {
        title: data.aboutTitle?.trim() || home.about.title,
        blurb: data.aboutBlurb?.trim() || home.about.blurb,
      },
      servicesIntro: {
        title: data.servicesTitle?.trim() || home.servicesIntro.title,
        blurb: data.servicesBlurb?.trim() || home.servicesIntro.blurb,
      },
      howItWorks: {
        title: data.howItWorksTitle?.trim() || home.howItWorks.title,
        blurb: data.howItWorksBlurb?.trim() || home.howItWorks.blurb,
        steps:
          data.howItWorksSteps?.length && data.howItWorksSteps.some((step) => step.title?.trim())
            ? data.howItWorksSteps.map((step, index) => ({
                title: step.title?.trim() || home.howItWorks.steps[index]?.title || "",
                body: step.body?.trim() || home.howItWorks.steps[index]?.body || "",
                icon: step.icon || home.howItWorks.steps[index]?.icon || "measure",
              }))
            : home.howItWorks.steps,
      },
      galleryIntro: {
        title: data.galleryTitle?.trim() || home.galleryIntro.title,
        blurb: data.galleryBlurb?.trim() || home.galleryIntro.blurb,
      },
      cta: {
        title: data.ctaTitle?.trim() || home.cta.title,
        blurb: data.ctaBlurb?.trim() || home.cta.blurb,
      },
    },
    serviceTeasers: await getServices(),
    galleryPreviewImages: (await getGalleryImages()).slice(0, 6),
  };
});

export const getServices = cache(async (): Promise<ServiceTeaser[]> => {
  const data = await sanityFetch<SanityService[]>(servicesQuery);
  if (!data?.length) return defaultServiceTeasers;

  return data.map((item) => {
    const fallback =
      defaultServiceTeasers.find((service) => service.slug === item.slug) ??
      defaultServiceTeasers[0];
    return mapService(item, fallback);
  });
});

export const getServiceBySlug = cache(async (slug: string): Promise<ServiceTeaser | undefined> => {
  const fallback = defaultServiceTeasers.find((service) => service.slug === slug);
  const data = await sanityFetch<SanityService>(serviceBySlugQuery, { slug });

  if (!data) return fallback;
  if (!fallback) return undefined;

  return mapService(data, fallback);
});

export const getAboutContent = cache(async () => {
  const data = await sanityFetch<SanityAboutPage>(aboutPageQuery);
  const defaults = defaultAboutPage;

  if (!data) {
    return {
      ...defaults,
      cta: {
        title: "Ready to use the backyard?",
        blurb: "Book a measure. We'll walk the site and send a quote you can compare.",
      },
    };
  }

  return {
    hero: {
      title: data.hero?.title?.trim() || defaults.hero.title,
      blurb: data.hero?.blurb?.trim() || defaults.hero.blurb,
      image: data.hero?.image
        ? resolveSanityImage(data.hero.image, defaults.hero.image)
        : defaults.hero.image,
    },
    sections:
      data.sections?.length && data.sections.some((section) => section.title?.trim())
        ? data.sections.map((section, index) => ({
            title: section.title?.trim() || defaults.sections[index]?.title || "",
            body: section.body?.trim() || defaults.sections[index]?.body || "",
            image: resolveSanityImage(
              section.image,
              defaults.sections[index]?.image ?? defaults.sections[0].image,
              1200,
            ),
          }))
        : defaults.sections,
    cta: {
      title: data.ctaTitle?.trim() || "Ready to use the backyard?",
      blurb:
        data.ctaBlurb?.trim() ||
        "Book a measure. We'll walk the site and send a quote you can compare.",
    },
  };
});

export const getSimplePage = cache(async (id: string, fallback: { title: string; blurb: string; bodyTitle?: string; body?: string[] }) => {
  const data = await sanityFetch<SanitySimplePage>(simplePageQuery, { id });
  if (!data) return fallback;

  return {
    title: data.title?.trim() || fallback.title,
    blurb: data.blurb?.trim() || fallback.blurb,
    bodyTitle: data.bodyTitle?.trim() || fallback.bodyTitle,
    body: data.bodyParagraphs?.filter(Boolean).length
      ? data.bodyParagraphs.filter((paragraph): paragraph is string => Boolean(paragraph?.trim()))
      : fallback.body,
  };
});

export const getGalleryContent = cache(async () => {
  const page = await getSimplePage("galleryPage", {
    title: defaultGalleryPage.hero.title,
    blurb: defaultGalleryPage.hero.blurb,
  });
  const images = await getGalleryImages();
  return { page, images };
});

export const getGalleryImages = cache(async (): Promise<GalleryImage[]> => {
  const data = await sanityFetch<SanityGalleryImage[]>(galleryQuery);
  if (!data?.length) return defaultGalleryImages;

  return data.map((item, index) =>
    resolveGalleryImage(item, defaultGalleryImages[index] ?? defaultGalleryImages[0]),
  );
});

export const getContactContent = cache(async () => {
  const page = await getSimplePage("contactPage", {
    title: defaultContactPage.hero.title,
    blurb: defaultContactPage.hero.blurb,
    bodyTitle: defaultContactPage.about.title,
    body: defaultContactPage.about.body,
  });
  const { contactDetails } = await getSiteSettings();
  return { page, contactDetails };
});

export const getQuoteContent = cache(async () =>
  getSimplePage("quotePage", defaultQuotePage.hero),
);

export const getServicesPageContent = cache(async () => {
  const page = await getSimplePage("servicesPage", defaultServicesPage.hero);
  const serviceTeasers = await getServices();
  return { page, serviceTeasers };
});

export type HomeHowItWorks = {
  title: string;
  blurb: string;
  steps: TrustStep[];
};

export async function getHowItWorksContent(): Promise<HomeHowItWorks> {
  const { home } = await getHomeContent();
  return home.howItWorks;
}

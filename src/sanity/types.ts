import type { TrustStepIcon } from "@/lib/placeholder-content";

export interface SanityImageField {
  asset?: { _ref?: string; _type?: string } | null;
  alt?: string | null;
}

export interface SanitySiteSettings {
  siteName?: string | null;
  siteTagline?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  hours?: string | null;
  area?: string | null;
  instagram?: string | null;
  people?: Array<{
    name?: string | null;
    role?: string | null;
    phone?: string | null;
    email?: string | null;
  }> | null;
}

export interface SanityHeroBlock {
  title?: string | null;
  blurb?: string | null;
  image?: SanityImageField | null;
}

export interface SanityHomePage {
  hero?: SanityHeroBlock | null;
  aboutTitle?: string | null;
  aboutBlurb?: string | null;
  servicesTitle?: string | null;
  servicesBlurb?: string | null;
  howItWorksTitle?: string | null;
  howItWorksBlurb?: string | null;
  howItWorksSteps?: Array<{
    title?: string | null;
    body?: string | null;
    icon?: TrustStepIcon | null;
  }> | null;
  galleryTitle?: string | null;
  galleryBlurb?: string | null;
  ctaTitle?: string | null;
  ctaBlurb?: string | null;
}

export interface SanityAboutPage {
  hero?: SanityHeroBlock | null;
  sections?: Array<{
    title?: string | null;
    body?: string | null;
    image?: SanityImageField | null;
  }> | null;
  ctaTitle?: string | null;
  ctaBlurb?: string | null;
}

export interface SanitySimplePage {
  title?: string | null;
  blurb?: string | null;
  bodyTitle?: string | null;
  bodyParagraphs?: string[] | null;
}

export interface SanityService {
  slug?: string | null;
  title?: string | null;
  blurb?: string | null;
  intro?: string | null;
  badge?: string | null;
  badgeTone?: "accent" | "timber" | null;
  image?: SanityImageField | null;
  sortOrder?: number | null;
}

export interface SanityGalleryImage {
  title?: string | null;
  staticSrc?: string | null;
  image?: SanityImageField | null;
  sortOrder?: number | null;
}

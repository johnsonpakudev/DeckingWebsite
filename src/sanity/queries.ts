export const siteSettingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  siteTagline,
  phone,
  email,
  address,
  hours,
  area,
  instagram,
  people[]{ name, role, phone, email }
}`;

export const homePageQuery = `*[_type == "homePage" && _id == "homePage"][0]{
  hero{
    title,
    blurb,
    image{ asset->{ _ref, _type }, alt }
  },
  aboutTitle,
  aboutBlurb,
  servicesTitle,
  servicesBlurb,
  howItWorksTitle,
  howItWorksBlurb,
  howItWorksSteps[]{ title, body, icon },
  galleryTitle,
  galleryBlurb,
  ctaTitle,
  ctaBlurb
}`;

export const aboutPageQuery = `*[_type == "aboutPage" && _id == "aboutPage"][0]{
  hero{
    title,
    blurb,
    image{ asset->{ _ref, _type }, alt }
  },
  sections[]{
    title,
    body,
    image{ asset->{ _ref, _type }, alt }
  },
  ctaTitle,
  ctaBlurb
}`;

export const simplePageQuery = `*[_type == "simplePage" && _id == $id][0]{
  title,
  blurb,
  bodyTitle,
  bodyParagraphs
}`;

export const servicesQuery = `*[_type == "service"] | order(sortOrder asc, title asc){
  "slug": slug.current,
  title,
  blurb,
  intro,
  badge,
  badgeTone,
  image{ asset->{ _ref, _type }, alt },
  sortOrder
}`;

export const serviceBySlugQuery = `*[_type == "service" && slug.current == $slug][0]{
  "slug": slug.current,
  title,
  blurb,
  intro,
  badge,
  badgeTone,
  image{ asset->{ _ref, _type }, alt }
}`;

export const galleryQuery = `*[_type == "galleryImage"] | order(sortOrder asc, title asc){
  title,
  staticSrc,
  image{ asset->{ _ref, _type }, alt },
  sortOrder
}`;

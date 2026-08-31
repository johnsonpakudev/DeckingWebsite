import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    defineField({ name: "hero", title: "Hero", type: "heroBlock" }),
    defineField({
      name: "aboutTitle",
      title: "About section title",
      type: "string",
    }),
    defineField({
      name: "aboutBlurb",
      title: "About section text",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "servicesTitle",
      title: "Services section title",
      type: "string",
    }),
    defineField({
      name: "servicesBlurb",
      title: "Services section text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "howItWorksTitle",
      title: "Process section title",
      type: "string",
    }),
    defineField({
      name: "howItWorksBlurb",
      title: "Process section text",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "howItWorksSteps",
      title: "Process steps",
      type: "array",
      of: [{ type: "trustStep" }],
    }),
    defineField({
      name: "galleryTitle",
      title: "Gallery section title",
      type: "string",
    }),
    defineField({
      name: "galleryBlurb",
      title: "Gallery section text",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "ctaTitle",
      title: "Bottom CTA title",
      type: "string",
    }),
    defineField({
      name: "ctaBlurb",
      title: "Bottom CTA text",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    prepare: () => ({ title: "Home page" }),
  },
});

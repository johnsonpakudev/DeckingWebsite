import { defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    defineField({ name: "hero", title: "Hero", type: "heroBlock" }),
    defineField({
      name: "sections",
      title: "Content sections",
      type: "array",
      of: [{ type: "contentSection" }],
    }),
    defineField({ name: "ctaTitle", title: "Bottom CTA title", type: "string" }),
    defineField({ name: "ctaBlurb", title: "Bottom CTA text", type: "text", rows: 3 }),
  ],
  preview: {
    prepare: () => ({ title: "About page" }),
  },
});

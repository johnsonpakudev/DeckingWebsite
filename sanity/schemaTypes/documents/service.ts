import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "blurb", title: "Short description", type: "text", rows: 3 }),
    defineField({ name: "intro", title: "Full description", type: "text", rows: 6 }),
    defineField({ name: "badge", title: "Badge label", type: "string" }),
    defineField({
      name: "badgeTone",
      title: "Badge colour",
      type: "string",
      options: {
        list: [
          { title: "Accent (blue)", value: "accent" },
          { title: "Timber (gold)", value: "timber" },
        ],
        layout: "radio",
      },
      initialValue: "accent",
    }),
    defineField({
      name: "image",
      title: "Card image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "sortOrder",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Sort order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "blurb", media: "image" },
  },
});

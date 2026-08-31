import { defineField, defineType } from "sanity";

export const simplePage = defineType({
  name: "simplePage",
  title: "Simple page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Page title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "blurb", title: "Intro text", type: "text", rows: 4 }),
    defineField({
      name: "bodyTitle",
      title: "Body heading",
      type: "string",
      description: "Optional second heading below the hero.",
    }),
    defineField({
      name: "bodyParagraphs",
      title: "Body paragraphs",
      type: "array",
      of: [{ type: "text", rows: 4 }],
    }),
  ],
});

import { defineField, defineType } from "sanity";

export const trustStep = defineType({
  name: "trustStep",
  title: "Process step",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "body", title: "Description", type: "text", rows: 3 }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: {
        list: [
          { title: "Site measure", value: "measure" },
          { title: "Clear quote", value: "quote" },
          { title: "Build & handover", value: "handover" },
        ],
        layout: "radio",
      },
      initialValue: "measure",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "body" },
  },
});

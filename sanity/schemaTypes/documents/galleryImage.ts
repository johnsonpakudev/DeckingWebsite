import { defineField, defineType } from "sanity";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Gallery image",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Internal label",
      type: "string",
      description: "For your reference in the CMS — not shown on the site.",
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      description: "Upload a photo here. After uploading, click the image and fill in Alt text — publishing is blocked until alt text is set.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Required. A short description of the photo, e.g. “Merbau deck with glass balustrade”.",
          validation: (rule) =>
            rule.required().error("Add alt text to publish — click the photo above, then fill in this field."),
        }),
      ],
    }),
    defineField({
      name: "staticSrc",
      title: "Static image path (optional)",
      type: "string",
      description: "Use while migrating existing /public images, e.g. /brand/ValourImages/image1.webp",
    }),
    defineField({
      name: "sortOrder",
      title: "Sort order",
      type: "number",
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
    select: { title: "title", subtitle: "staticSrc", media: "image" },
  },
});

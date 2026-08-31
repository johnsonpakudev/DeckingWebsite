import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Business name", type: "string" }),
    defineField({ name: "siteTagline", title: "Tagline", type: "string" }),
    defineField({ name: "phone", title: "Main phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string", description: "Leave blank to hide on the site." }),
    defineField({ name: "address", title: "Address", type: "string" }),
    defineField({ name: "hours", title: "Business hours", type: "string" }),
    defineField({ name: "area", title: "Service area", type: "string" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({
      name: "people",
      title: "Contact people",
      type: "array",
      of: [{ type: "contactPerson" }],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});

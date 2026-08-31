import { defineField, defineType } from "sanity";

export const contactPerson = defineType({
  name: "contactPerson",
  title: "Contact person",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});

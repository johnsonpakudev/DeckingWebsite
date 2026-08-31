import type { StructureBuilder } from "sanity/structure";

const singleton = (S: StructureBuilder, type: string, title: string, id: string) =>
  S.listItem()
    .title(title)
    .id(id)
    .child(
      S.document()
        .schemaType(type)
        .documentId(id)
        .title(title),
    );

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Valour Construction")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              singleton(S, "siteSettings", "Site settings", "siteSettings"),
              singleton(S, "homePage", "Home", "homePage"),
              singleton(S, "aboutPage", "About", "aboutPage"),
              singleton(S, "simplePage", "Services", "servicesPage"),
              singleton(S, "simplePage", "Gallery", "galleryPage"),
              singleton(S, "simplePage", "Contact", "contactPage"),
              singleton(S, "simplePage", "Get a quote", "quotePage"),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem("service")
        .title("Services")
        .child(S.documentTypeList("service").title("Services")),
      S.documentTypeListItem("galleryImage")
        .title("Gallery photos")
        .child(S.documentTypeList("galleryImage").title("Gallery photos")),
    ]);

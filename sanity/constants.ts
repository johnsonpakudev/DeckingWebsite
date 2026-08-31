/** Page documents Eugene edits in place — never created as new routes in Studio. */
export const PAGE_SINGLETON_SCHEMA_TYPES = [
  "siteSettings",
  "homePage",
  "aboutPage",
  "simplePage",
] as const;

export const PAGE_SINGLETON_DOCUMENT_IDS = [
  "siteSettings",
  "homePage",
  "aboutPage",
  "servicesPage",
  "galleryPage",
  "contactPage",
  "quotePage",
] as const;

/** Individual services and gallery photos — editors can delete these from Studio. */
export const DELETABLE_DOCUMENT_TYPES = ["service", "galleryImage"] as const;

export const RESTRICTED_DOCUMENT_ACTIONS = ["delete", "duplicate", "unpublish"] as const;

export function isPageSingleton(schemaType: string, documentId?: string | null): boolean {
  if (PAGE_SINGLETON_SCHEMA_TYPES.includes(schemaType as (typeof PAGE_SINGLETON_SCHEMA_TYPES)[number])) {
    if (schemaType === "simplePage") {
      return Boolean(documentId && PAGE_SINGLETON_DOCUMENT_IDS.includes(documentId as (typeof PAGE_SINGLETON_DOCUMENT_IDS)[number]));
    }
    return true;
  }
  return false;
}

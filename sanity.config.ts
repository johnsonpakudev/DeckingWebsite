import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import {
  DELETABLE_DOCUMENT_TYPES,
  PAGE_SINGLETON_SCHEMA_TYPES,
  RESTRICTED_DOCUMENT_ACTIONS,
} from "./sanity/constants";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "valour-construction",
  title: "Valour Construction",
  projectId: projectId || "placeholder",
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({ structure }),
    ...(projectId ? [visionTool({ defaultApiVersion: apiVersion })] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) =>
      prev.filter(
        (template) =>
          !PAGE_SINGLETON_SCHEMA_TYPES.includes(
            template.schemaType as (typeof PAGE_SINGLETON_SCHEMA_TYPES)[number],
          ),
      ),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) => {
      if (creationContext.type === "global" || creationContext.type === "structure") {
        return prev.filter(
          (option) =>
            !PAGE_SINGLETON_SCHEMA_TYPES.some((type) => option.templateId.startsWith(type)),
        );
      }
      return prev;
    },
    actions: (prev, { schemaType }) => {
      if (
        DELETABLE_DOCUMENT_TYPES.includes(
          schemaType as (typeof DELETABLE_DOCUMENT_TYPES)[number],
        )
      ) {
        return prev;
      }

      return prev.filter(
        ({ action }) =>
          !action ||
          !RESTRICTED_DOCUMENT_ACTIONS.includes(
            action as (typeof RESTRICTED_DOCUMENT_ACTIONS)[number],
          ),
      );
    },
  },
});

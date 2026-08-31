import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../../sanity/env";

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

export function urlForImage(source: SanityImageSource | null | undefined, width = 1600) {
  if (!builder || !source) return null;
  return builder.image(source).width(width).auto("format").quality(80).url();
}

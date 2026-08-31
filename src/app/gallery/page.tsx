import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getGalleryContent, getSiteSettings } from "@/lib/content";
import { buildPageMetadata, buildTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteName }, { page }] = await Promise.all([getSiteSettings(), getGalleryContent()]);

  return buildPageMetadata({
    title: buildTitle("Gallery", siteName),
    description: page.blurb,
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const { page, images } = await getGalleryContent();

  return (
    <>
      <PageHero title={page.title} blurb={page.blurb} />
      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image) => (
              <figure
                key={image.src}
                className="relative aspect-[4/3] overflow-hidden rounded border border-border bg-surface"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                />
                <figcaption className="sr-only">{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

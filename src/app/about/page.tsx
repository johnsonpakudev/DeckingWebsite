import type { Metadata } from "next";
import Image from "next/image";
import { BrandLockup } from "@/components/Brand";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getAboutContent, getSiteSettings } from "@/lib/content";
import { buildPageMetadata, buildTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteName }, aboutPage] = await Promise.all([getSiteSettings(), getAboutContent()]);

  return buildPageMetadata({
    title: buildTitle("About", siteName),
    description: aboutPage.hero.blurb,
    path: "/about",
    image: aboutPage.hero.image.src.startsWith("http") ? aboutPage.hero.image.src : undefined,
  });
}

export default async function AboutPage() {
  const aboutPage = await getAboutContent();

  return (
    <>
      <PageHero
        title={aboutPage.hero.title}
        blurb={aboutPage.hero.blurb}
        image={aboutPage.hero.image}
      />
      {aboutPage.sections.map((block, index) => (
        <Section key={block.title}>
          <Container>
            <div
              className={`grid gap-8 lg:grid-cols-2 lg:items-center ${
                index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div>
                <h2 className="text-4xl">{block.title}</h2>
                <p className="mt-4 text-muted">{block.body}</p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded border border-border bg-surface">
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
          </Container>
        </Section>
      ))}
      <Section className="bg-surface text-on-dark">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
            <BrandLockup className="mx-auto h-auto w-48 lg:w-full" />
            <div>
              <h2 className="text-4xl sm:text-5xl">{aboutPage.cta.title}</h2>
              <p className="mt-4 max-w-2xl text-on-dark/75">{aboutPage.cta.blurb}</p>
              <div className="mt-6">
                <Button href="/quote">Book a measure & quote</Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

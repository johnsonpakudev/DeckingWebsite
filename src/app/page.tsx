import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HowItWorks } from "@/components/HowItWorks";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getHomeContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Valour Construction | Sydney decking, pergolas & outdoor living",
  description:
    "Sydney decking, pergolas, and outdoor entertaining built with care. Book a site measure and get a clear quote before anyone lifts a board.",
  path: "/",
});

export default async function HomePage() {
  const { home, serviceTeasers, galleryPreviewImages } = await getHomeContent();

  return (
    <>
      <PageHero
        title={home.hero.title}
        blurb={home.hero.blurb}
        image={home.hero.image}
        secondaryCta={home.hero.secondaryCta}
        wordmark
      >
        <Card className="p-4">
          <p className="font-label text-[0.65rem] font-medium uppercase tracking-[0.15em] text-accent">
            Get a quote
          </p>
          <div className="mt-3">
            <LeadForm variant="quote" compact />
          </div>
        </Card>
      </PageHero>

      <Section>
        <Container>
          <h2 className="text-4xl sm:text-5xl">{home.about.title}</h2>
          <p className="mt-4 max-w-2xl text-muted">{home.about.blurb}</p>
          <div className="mt-6">
            <Button href="/about" variant="secondary">
              About Valour
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-4xl sm:text-5xl">{home.servicesIntro.title}</h2>
          <p className="mt-4 max-w-2xl text-muted">{home.servicesIntro.blurb}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {serviceTeasers.map((teaser) => (
              <ServiceCard
                key={teaser.slug}
                teaser={teaser}
                href={`/services/${teaser.slug}`}
              />
            ))}
          </div>
        </Container>
      </Section>

      <HowItWorks />

      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl sm:text-5xl">{home.galleryIntro.title}</h2>
              <p className="mt-3 max-w-xl text-muted">{home.galleryIntro.blurb}</p>
            </div>
            <Button href="/gallery" variant="secondary">
              View decking projects
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPreviewImages.map((image) => (
              <Link
                key={image.src}
                href="/gallery"
                className="relative block aspect-[4/3] overflow-hidden rounded border border-border bg-surface"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <GoogleReviewsSection />

      <Section className="bg-surface text-on-dark">
        <Container>
          <h2 className="text-4xl sm:text-5xl">{home.cta.title}</h2>
          <p className="mt-4 max-w-2xl text-on-dark/75">{home.cta.blurb}</p>
          <div className="mt-6">
            <Button href="/quote">Book a measure & quote</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getServicesPageContent, getSiteSettings } from "@/lib/content";
import { buildPageMetadata, buildTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteName }, { page }] = await Promise.all([
    getSiteSettings(),
    getServicesPageContent(),
  ]);

  return buildPageMetadata({
    title: buildTitle("Services", siteName),
    description: page.blurb,
    path: "/services",
  });
}

export default async function ServicesPage() {
  const { page, serviceTeasers } = await getServicesPageContent();

  return (
    <>
      <PageHero title={page.title} blurb={page.blurb} />
      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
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
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceFaqSection } from "@/components/ServiceFaqSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getServiceBySlug, getServices, getSiteSettings } from "@/lib/content";
import { getServiceFaqs, getServiceHighlights } from "@/lib/placeholder-content";
import { absoluteUrl, buildPageMetadata, buildTitle } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [{ siteName }, service] = await Promise.all([
    getSiteSettings(),
    getServiceBySlug(slug),
  ]);

  if (!service) {
    return buildPageMetadata({
      title: buildTitle("Services", siteName),
      path: "/services",
    });
  }

  return buildPageMetadata({
    title: buildTitle(service.title, siteName),
    description: service.intro,
    path: `/services/${service.slug}`,
    image: service.image.src.startsWith("http") ? service.image.src : undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, { siteName, contactDetails }] = await Promise.all([
    getServiceBySlug(slug),
    getSiteSettings(),
  ]);

  if (!service) {
    notFound();
  }

  const highlights = getServiceHighlights(slug);
  const faqs = getServiceFaqs(slug);
  const serviceUrl = absoluteUrl(`/services/${service.slug}`);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.intro,
    url: serviceUrl,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteName,
      telephone: contactDetails.phone.replace(/\s/g, ""),
      areaServed: contactDetails.area,
    },
    areaServed: contactDetails.area,
    image: service.image.src.startsWith("http")
      ? service.image.src
      : absoluteUrl(service.image.src),
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <PageHero title={service.title} blurb={service.blurb} />
      <Section>
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: service.title },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="space-y-6 text-muted">
              <p>{service.intro}</p>
              {highlights.length ? (
                <div>
                  <h2 className="text-2xl text-foreground">What&apos;s included</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    {highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div className="pt-2">
                <Button href="/quote" variant="timber">
                  Book a measure & quote
                </Button>
              </div>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded border border-border bg-surface">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {faqs.length ? (
        <Section className="border-t border-border bg-surface/30">
          <Container>
            <ServiceFaqSection faqs={faqs} />
          </Container>
        </Section>
      ) : null}

      <Section>
        <Container>
          <h2 className="text-3xl sm:text-4xl">Other services</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Explore more of what we build across Sydney, or{" "}
            <Link href="/contact" className="text-foreground underline hover:text-accent">
              get in touch
            </Link>{" "}
            to talk through your project.
          </p>
          <div className="mt-6">
            <Button href="/services" variant="secondary">
              View all services
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

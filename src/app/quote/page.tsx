import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getQuoteContent, getSiteSettings } from "@/lib/content";
import { buildPageMetadata, buildTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteName }, page] = await Promise.all([getSiteSettings(), getQuoteContent()]);

  return buildPageMetadata({
    title: buildTitle("Book a quote", siteName),
    description: page.blurb,
    path: "/quote",
  });
}

export default async function QuotePage() {
  const page = await getQuoteContent();

  return (
    <>
      <PageHero title={page.title} blurb={page.blurb} />
      <Section>
        <Container>
          <Card className="max-w-xl p-6 sm:p-8">
            <LeadForm variant="quote" />
          </Card>
        </Container>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Section } from "@/components/ui/Section";
import { getContactContent, getSiteSettings } from "@/lib/content";
import { buildPageMetadata, buildTitle } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ siteName }, { page }] = await Promise.all([getSiteSettings(), getContactContent()]);

  return buildPageMetadata({
    title: buildTitle("Contact", siteName),
    description: page.blurb,
    path: "/contact",
  });
}

export default async function ContactPage() {
  const { page, contactDetails } = await getContactContent();

  return (
    <>
      <PageHero title={page.title} blurb={page.blurb} />
      <Section>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              {page.bodyTitle ? (
                <h2 className="text-4xl sm:text-5xl">{page.bodyTitle}</h2>
              ) : null}
              {page.body?.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-xl text-muted">
                  {paragraph}
                </p>
              ))}

              <ul className="mt-8 space-y-6">
                {contactDetails.people.map((person) => (
                  <li key={person.name}>
                    <p className="font-label text-xs uppercase tracking-[0.15em] text-accent">
                      {person.role}
                    </p>
                    <p className="mt-1 text-2xl">{person.name}</p>
                    {person.email.trim() ? (
                      <p className="mt-2 text-sm">
                        <a
                          href={`mailto:${person.email}`}
                          className="text-foreground hover:text-accent"
                        >
                          {person.email}
                        </a>
                      </p>
                    ) : null}
                    <p className="mt-1 text-sm">
                      <a
                        href={`tel:${person.phone.replace(/\s/g, "")}`}
                        className="text-foreground hover:text-accent"
                      >
                        {person.phone}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="font-label text-xs uppercase tracking-[0.15em] text-accent">
                    Hours
                  </dt>
                  <dd className="mt-2 text-sm text-muted">{contactDetails.hours}</dd>
                </div>
                <div>
                  <dt className="font-label text-xs uppercase tracking-[0.15em] text-accent">
                    Service area
                  </dt>
                  <dd className="mt-2 text-sm text-muted">{contactDetails.area}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-label text-xs uppercase tracking-[0.15em] text-accent">
                    Office
                  </dt>
                  <dd className="mt-2 text-sm text-muted">{contactDetails.address}</dd>
                </div>
                <div>
                  <dt className="font-label text-xs uppercase tracking-[0.15em] text-accent">
                    Instagram
                  </dt>
                  <dd className="mt-2 text-sm">
                    <a
                      href={contactDetails.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
                    >
                      <InstagramIcon />
                      @valour_construction
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <Card className="p-6 sm:p-8">
              <p className="font-label text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Send a message
              </p>
              <h2 className="mt-2 text-3xl">Contact the crew</h2>
              <p className="mt-2 text-sm text-muted">
                Name, email, and a short note. We will come back to you.
              </p>
              <div className="mt-6">
                <LeadForm variant="contact" />
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}

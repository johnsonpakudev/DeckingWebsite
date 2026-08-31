import Link from "next/link";
import type { ReactNode } from "react";
import { BrandLockupCropped } from "@/components/Brand";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import {
  navItems,
  serviceTeasers,
} from "@/lib/placeholder-content";
import { getSiteSettings } from "@/lib/content";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <p className="font-label text-xs font-medium uppercase tracking-[0.15em] text-accent">
      {children}
    </p>
  );
}

function FooterNavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-label text-xs font-medium uppercase tracking-[0.15em] text-on-dark/70 transition-colors hover:text-accent"
    >
      {children}
    </Link>
  );
}

export async function Footer() {
  const year = new Date().getFullYear();
  const { siteName, contactDetails } = await getSiteSettings();
  const phoneHref = `tel:${contactDetails.phone.replace(/\s/g, "")}`;
  const director = contactDetails.people[0];

  return (
    <footer className="bg-surface text-on-dark">
      <div className="h-0.5 bg-timber" />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:items-start lg:gap-8">
          <div>
            <Link
              href="/"
              className="inline-block w-44 max-w-full sm:w-52"
              aria-label="Valour Construction home"
            >
              <BrandLockupCropped className="h-auto w-full" />
            </Link>
          </div>

          <div>
            <FooterHeading>Explore</FooterHeading>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Footer">
              {navItems.map((item) => (
                <FooterNavLink key={item.href} href={item.href}>
                  {item.label}
                </FooterNavLink>
              ))}
            </nav>
          </div>

          <div>
            <FooterHeading>Services</FooterHeading>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Footer services">
              {serviceTeasers.map((service) => (
                <FooterNavLink key={service.slug} href={`/services/${service.slug}`}>
                  {service.title}
                </FooterNavLink>
              ))}
            </nav>
          </div>

          <div>
            <FooterHeading>Contact</FooterHeading>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-on-dark/80">
              {director ? <p>{director.name}</p> : null}
              <a href={phoneHref} className="transition-colors hover:text-accent">
                {contactDetails.phone}
              </a>
              {contactDetails.email.trim() ? (
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {contactDetails.email}
                </a>
              ) : null}
              <a
                href={contactDetails.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <InstagramIcon />
                @valour_construction
              </a>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-on-dark/10">
        <Container className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-on-dark/45">
            © {year} {siteName}
          </p>
          <p className="font-label text-[10px] uppercase tracking-[0.15em] text-on-dark/40">
            {contactDetails.area}
            {" · "}
            {contactDetails.address}
          </p>
        </Container>
      </div>
    </footer>
  );
}

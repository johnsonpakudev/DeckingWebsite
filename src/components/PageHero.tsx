import Image from "next/image";
import type { ReactNode } from "react";
import { BrandWordmark } from "@/components/Brand";
import { BlueprintOverlay } from "@/components/ui/BlueprintOverlay";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  siteTagline,
  type HeroCta,
  type PageImage,
} from "@/lib/placeholder-content";

interface PageHeroProps {
  title: string;
  blurb: string;
  image?: PageImage;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  wordmark?: boolean;
  children?: ReactNode;
}

export function PageHero({
  title,
  blurb,
  image,
  primaryCta,
  secondaryCta,
  wordmark = false,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-surface text-on-dark">
      {image ? (
        <div className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-surface/75" />
        </div>
      ) : null}
      <BlueprintOverlay />
      <Container className="relative py-16 sm:py-24">
        <div
          className={
            children
              ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,24rem)] lg:items-center lg:gap-12"
              : undefined
          }
        >
          <div>
            {wordmark ? (
              <BrandWordmark
                className="h-auto w-full max-w-[18rem] sm:max-w-sm md:max-w-md"
                priority
              />
            ) : (
              <p className="font-label text-xs font-medium uppercase tracking-[0.15em] text-accent">
                {siteTagline}
              </p>
            )}
            <h1
              className={
                wordmark
                  ? "mt-6 max-w-3xl text-4xl sm:text-5xl md:text-6xl"
                  : "mt-3 max-w-3xl text-5xl sm:text-6xl md:text-7xl"
              }
            >
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-on-dark/80 sm:text-lg">{blurb}</p>
            {primaryCta || secondaryCta ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryCta ? (
                  <Button href={primaryCta.href} variant={primaryCta.variant ?? "primary"}>
                    {primaryCta.label}
                  </Button>
                ) : null}
                {secondaryCta ? (
                  <Button
                    href={secondaryCta.href}
                    variant={secondaryCta.variant ?? "secondary"}
                  >
                    {secondaryCta.label}
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>
          {children ? <div>{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

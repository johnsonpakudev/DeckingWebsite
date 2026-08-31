"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <Section>
      <Container>
        <h1 className="text-5xl">Something went wrong</h1>
        <p className="mt-3 max-w-xl text-muted">
          The template hit an unexpected error. Try again or return home.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
      </Container>
    </Section>
  );
}

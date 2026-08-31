import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section>
      <Container>
        <h1 className="text-5xl">Page not found</h1>
        <p className="mt-3 max-w-xl text-muted">
          That page doesn&apos;t exist. Head back to the homepage or browse our services.
        </p>
        <div className="mt-6">
          <Button href="/">Back home</Button>
        </div>
      </Container>
    </Section>
  );
}

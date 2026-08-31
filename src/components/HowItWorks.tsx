import { BlueprintOverlay } from "@/components/ui/BlueprintOverlay";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { StepIcon } from "@/components/ui/StepIcon";
import { getHowItWorksContent } from "@/lib/content";

export async function HowItWorks() {
  const howItWorks = await getHowItWorksContent();

  return (
    <section className="relative overflow-hidden bg-surface py-12 text-on-dark sm:py-16">
      <BlueprintOverlay />
      <Container className="relative">
        <h2 className="text-4xl sm:text-5xl">{howItWorks.title}</h2>
        <p className="mt-4 max-w-2xl text-on-dark/75">{howItWorks.blurb}</p>

        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {howItWorks.steps.map((step) => (
            <li key={step.title}>
              <Card tone="dark" className="relative h-full bg-primary/80 p-6">
                <div className="flex items-center gap-3">
                  <StepIcon name={step.icon} />
                  <h3 className="text-2xl">{step.title}</h3>
                </div>
                <p className="mt-3 text-sm text-on-dark/70">{step.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

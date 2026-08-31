import { JsonLd } from "@/components/JsonLd";

export interface ServiceFaq {
  question: string;
  answer: string;
}

interface ServiceFaqSectionProps {
  faqs: ServiceFaq[];
}

export function ServiceFaqSection({ faqs }: ServiceFaqSectionProps) {
  if (!faqs.length) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section aria-labelledby="service-faq-heading">
      <JsonLd data={jsonLd} />
      <h2 id="service-faq-heading" className="text-3xl sm:text-4xl">
        Common questions
      </h2>
      <dl className="mt-6 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="text-lg font-medium text-foreground">{faq.question}</dt>
            <dd className="mt-2 text-muted">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

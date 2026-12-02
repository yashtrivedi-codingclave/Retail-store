import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/homepage";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-white py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2
            id="faq-heading"
            className="font-heading font-bold text-brand-navy text-3xl sm:text-4xl mb-3"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-brand-muted text-lg">
            Everything you need to know before you shop.
          </p>
        </div>

        <Accordion>
          {faqItems.map((item, idx) => (
            <AccordionItem key={idx} value={`faq-${idx}`}>
              <AccordionTrigger className="text-brand-text font-medium text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-brand-muted leading-relaxed">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

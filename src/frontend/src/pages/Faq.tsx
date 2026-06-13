import type { Faq } from "@/backend";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { useFaqs } from "@/hooks/useFaqs";
import { useSiteContent } from "@/hooks/useSiteContent";
import { HelpCircle } from "lucide-react";

function FaqSkeleton() {
  return (
    <div className="space-y-3" data-ocid="faq.loading_state">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="border border-border rounded-xl px-6 py-5 bg-card space-y-2"
        >
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl"
      data-ocid="faq.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
        <HelpCircle className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-display font-semibold text-foreground mb-2">
        No FAQs yet
      </h3>
      <p className="text-muted-foreground text-sm max-w-sm">
        Frequently asked questions will appear here once they've been added.
      </p>
    </div>
  );
}

function FaqItem({ faq, index }: { faq: Faq; index: number }) {
  return (
    <AccordionItem
      value={faq.id.toString()}
      className="border border-border rounded-xl overflow-hidden bg-card mb-3 last:mb-0 shadow-subtle"
      data-ocid={`faq.item.${index + 1}`}
    >
      <AccordionTrigger
        className="px-6 py-5 text-left font-display font-semibold text-foreground text-base
          hover:text-primary hover:no-underline transition-colors duration-200
          [&[data-state=open]]:text-primary
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-ocid={`faq.toggle.${index + 1}`}
      >
        {faq.question}
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border pt-4">
        {faq.answer}
      </AccordionContent>
    </AccordionItem>
  );
}

export default function FaqPage() {
  const { data: faqs, isLoading, isError } = useFaqs();
  const { data: site } = useSiteContent();

  const pageLabel = site?.faqPageLabel ?? "Support";
  const pageHeading = site?.faqPageHeading ?? "Frequently Asked Questions";
  const pageSubheading =
    site?.faqPageSubheading ??
    "Everything you need to know about our T-shirts, ordering, and shipping.";

  const sortedFaqs = faqs
    ? [...faqs].sort((a, b) => Number(a.order) - Number(b.order))
    : [];

  return (
    <div data-ocid="faq.page">
      {/* Page header */}
      <section className="py-14 border-b border-border bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-display text-xs font-bold tracking-widest uppercase mb-3">
            {pageLabel}
          </p>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-secondary-foreground tracking-tight mb-3">
            {pageHeading}
          </h1>
          <p className="text-secondary-foreground/60 max-w-xl mx-auto text-base">
            {pageSubheading}
          </p>
        </div>
      </section>

      {/* Red accent stripe */}
      <div className="h-1 bg-primary w-full" />

      {/* FAQ list */}
      <section data-ocid="faq.list" className="bg-background py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <FaqSkeleton />
          ) : isError ? (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="faq.error_state"
            >
              <p className="text-base">
                Failed to load FAQs. Please try again later.
              </p>
            </div>
          ) : sortedFaqs.length === 0 ? (
            <EmptyState />
          ) : (
            <Accordion type="single" collapsible className="w-full">
              {sortedFaqs.map((faq, index) => (
                <FaqItem key={faq.id.toString()} faq={faq} index={index} />
              ))}
            </Accordion>
          )}
        </div>
      </section>
    </div>
  );
}

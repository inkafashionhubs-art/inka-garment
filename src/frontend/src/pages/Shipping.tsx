import { Skeleton } from "@/components/ui/skeleton";
import { useShipping } from "@/hooks/useShipping";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Truck } from "lucide-react";

function ShippingSkeleton() {
  return (
    <div className="space-y-3" data-ocid="shipping.loading_state">
      {[1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className="h-5 w-full rounded-md" />
      ))}
      <Skeleton className="h-5 w-2/3 rounded-md" />
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl"
      data-ocid="shipping.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
        <Truck className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-display font-semibold text-foreground mb-2">
        No shipping info yet
      </h3>
      <p className="text-muted-foreground text-sm max-w-sm">
        Shipping details will appear here once they've been added.
      </p>
    </div>
  );
}

export default function ShippingPage() {
  const { data: shipping, isLoading, isError } = useShipping();
  const { data: site } = useSiteContent();

  const pageLabel = site?.navShipping ?? "Shipping";
  const pageHeading = site?.shippingPageHeading ?? "Shipping Information";
  const pageSubheading =
    site?.shippingPageSubheading ??
    "Everything you need to know about delivery times, rates, and policies.";

  const content = shipping?.content ?? "";

  return (
    <div data-ocid="shipping.page">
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

      {/* Shipping content */}
      <section
        data-ocid="shipping.content_section"
        className="bg-background py-16"
      >
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <ShippingSkeleton />
          ) : isError ? (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="shipping.error_state"
            >
              <p className="text-base">
                Failed to load shipping info. Please try again later.
              </p>
            </div>
          ) : !content.trim() ? (
            <EmptyState />
          ) : (
            <div
              data-ocid="shipping.content_block"
              className="border border-border rounded-xl bg-card px-8 py-8 shadow-subtle"
            >
              <p className="text-foreground text-base leading-relaxed whitespace-pre-wrap">
                {content}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

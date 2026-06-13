import { u as useSiteContent, j as jsxRuntimeExports } from "./index-C1gu3GZP.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { u as useShipping, T as Truck } from "./useShipping-C2t98sLg.js";
function ShippingSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "shipping.loading_state", children: [
    [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded-md" }, i)),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-2/3 rounded-md" })
  ] });
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl",
      "data-ocid": "shipping.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-8 h-8 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-semibold text-foreground mb-2", children: "No shipping info yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "Shipping details will appear here once they've been added." })
      ]
    }
  );
}
function ShippingPage() {
  const { data: shipping, isLoading, isError } = useShipping();
  const { data: site } = useSiteContent();
  const pageLabel = (site == null ? void 0 : site.navShipping) ?? "Shipping";
  const pageHeading = (site == null ? void 0 : site.shippingPageHeading) ?? "Shipping Information";
  const pageSubheading = (site == null ? void 0 : site.shippingPageSubheading) ?? "Everything you need to know about delivery times, rates, and policies.";
  const content = (shipping == null ? void 0 : shipping.content) ?? "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "shipping.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 border-b border-border bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-display text-xs font-bold tracking-widest uppercase mb-3", children: pageLabel }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-secondary-foreground tracking-tight mb-3", children: pageHeading }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-secondary-foreground/60 max-w-xl mx-auto text-base", children: pageSubheading })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-primary w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "shipping.content_section",
        className: "bg-background py-16",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-3xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ShippingSkeleton, {}) : isError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-16 text-muted-foreground",
            "data-ocid": "shipping.error_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base", children: "Failed to load shipping info. Please try again later." })
          }
        ) : !content.trim() ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "shipping.content_block",
            className: "border border-border rounded-xl bg-card px-8 py-8 shadow-subtle",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-base leading-relaxed whitespace-pre-wrap", children: content })
          }
        ) })
      }
    )
  ] });
}
export {
  ShippingPage as default
};

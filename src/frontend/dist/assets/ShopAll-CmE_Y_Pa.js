import { u as useSiteContent, j as jsxRuntimeExports, a as useRouter } from "./index-C1gu3GZP.js";
import { P as ProductCarousel } from "./ProductCarousel-C8v-SPCg.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { u as useProducts } from "./useProducts-DRTDzcN3.js";
import { i as isExternalPlaceholderUrl, g as getPlaceholderImage } from "./productImages-IBw3bpI6.js";
import { m as motion } from "./proxy-QqVLuxOC.js";
import { P as Package } from "./package-BoONGt_P.js";
function ProductCard({ product, index, cardHint }) {
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": `shopall.product.${index + 1}`,
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index % 6 * 0.07, ease: "easeOut" },
      className: "group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.18)] cursor-pointer",
      onClick: () => router.navigate({
        to: "/product/$id",
        params: { id: product.id.toString() }
      }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductCarousel,
          {
            images: (() => {
              const raw = product.image.getDirectURL();
              return [
                isExternalPlaceholderUrl(raw) ? getPlaceholderImage(product.name) : raw
              ];
            })(),
            title: product.name
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col p-4 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm uppercase tracking-wide text-foreground leading-tight", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-bold text-base", children: [
            "CA$",
            product.price.toFixed(2)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: cardHint })
        ] })
      ]
    }
  );
}
function ProductsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "shopall.products_loading_state",
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
      children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl overflow-hidden border border-border bg-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[4/3]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
            ] })
          ]
        },
        n
      ))
    }
  );
}
function ShopAllPage() {
  const { data: site } = useSiteContent();
  const { data: products, isLoading } = useProducts();
  const heading = (site == null ? void 0 : site.shopAllPageHeading) || "Shop All";
  const subheading = (site == null ? void 0 : site.shopAllPageSubheading) || "Browse our complete collection of premium T-shirts.";
  const cardHint = (site == null ? void 0 : site.gridCardHint) || "Tap to view details →";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "shopall.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "shopall.hero_section",
        className: "relative py-16 md:py-20 border-b border-border overflow-hidden",
        style: { background: "oklch(0.14 0.015 280)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04]",
              style: {
                backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
                backgroundSize: "20px 20px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container mx-auto px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: -10 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4 },
                className: "text-xs text-primary font-bold uppercase tracking-[0.25em] mb-3",
                children: "Full Catalogue"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h1,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.1 },
                className: "font-display font-black text-4xl md:text-5xl text-white tracking-tight",
                children: heading
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.2 },
                className: "text-white/50 mt-3 text-sm md:text-base max-w-md mx-auto",
                children: subheading
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "shopall.grid_section", className: "bg-background py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProductsSkeleton, {}) : !(products == null ? void 0 : products.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "shopall.empty_state",
        className: "flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-semibold text-foreground mb-2", children: "No products yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "Products will appear here once they have been added in the admin panel." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: products.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductCard,
      {
        product,
        index: i,
        cardHint
      },
      product.id.toString()
    )) }) }) })
  ] });
}
export {
  ShopAllPage as default
};

import { u as useSiteContent, j as jsxRuntimeExports, L as Link, a as useRouter } from "./index-C1gu3GZP.js";
import { P as ProductCarousel } from "./ProductCarousel-C8v-SPCg.js";
import { B as Badge } from "./badge-zF0PFjFh.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { u as useProducts } from "./useProducts-DRTDzcN3.js";
import { i as isExternalPlaceholderUrl, g as getPlaceholderImage } from "./productImages-IBw3bpI6.js";
import { m as motion } from "./proxy-QqVLuxOC.js";
import { P as Package } from "./package-BoONGt_P.js";
import { A as ArrowRight } from "./arrow-right-BsXa0dTK.js";
function Hero({ badge, title, tagline }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      "data-ocid": "home.hero_section",
      className: "relative flex items-center justify-center min-h-[480px] md:min-h-[560px] overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center",
            style: {
              backgroundImage: "url('/assets/generated/hero-industrial.dim_1600x600.jpg')"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              background: "linear-gradient(135deg, oklch(0.10 0.01 280 / 0.88) 0%, oklch(0.16 0.02 280 / 0.80) 60%, oklch(0.22 0.04 25 / 0.60) 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-[0.06]",
            style: {
              backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
              backgroundSize: "18px 18px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-4 py-20 max-w-3xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: -16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, ease: "easeOut" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6 px-4 py-1", children: badge })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.h1,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.1, ease: "easeOut" },
              className: "font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-5",
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.2, ease: "easeOut" },
              className: "text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed",
              children: tagline
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 h-16 pointer-events-none",
            style: {
              background: "linear-gradient(to bottom, transparent, oklch(var(--background)))"
            }
          }
        )
      ]
    }
  );
}
function ProductCard({ product, index, cardHint }) {
  const router = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      "data-ocid": `home.product.${index + 1}`,
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07, ease: "easeOut" },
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col bg-card border border-border rounded-xl overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[4/5]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3" })
        ] })
      ]
    },
    n
  )) });
}
function HomePage() {
  const { data: site } = useSiteContent();
  const { data: products, isLoading: productsLoading } = useProducts();
  const heroBadge = (site == null ? void 0 : site.heroBadge) ?? "Premium Quality";
  const heroTitle = (site == null ? void 0 : site.heroTitle) ?? "FORGED IN STYLE. WORN FOR STRENGTH.";
  const heroTagline = (site == null ? void 0 : site.heroTagline) ?? "Premium quality T-shirts built to last. Limited drops, maximum character.";
  const gridSectionLabel = (site == null ? void 0 : site.gridSectionLabel) ?? "Best Sellers";
  const gridHeading = (site == null ? void 0 : site.gridHeading) ?? "Best Sellers";
  const gridCardHint = (site == null ? void 0 : site.gridCardHint) ?? "Tap to view details →";
  const ctaLabel = (site == null ? void 0 : site.ctaLabel) ?? "Questions?";
  const ctaHeading = (site == null ? void 0 : site.ctaHeading) ?? "Need help choosing the right fit?";
  const ctaCopy = (site == null ? void 0 : site.ctaCopy) ?? "Browse our frequently asked questions for sizing, shipping, and care instructions.";
  const ctaButton = (site == null ? void 0 : site.ctaButton) ?? "View FAQ";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, { badge: heroBadge, title: heroTitle, tagline: heroTagline }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "products",
        "data-ocid": "home.products_section",
        className: "bg-background py-16",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.45, ease: "easeOut" },
              className: "flex items-end gap-4 mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-bold uppercase tracking-[0.2em] mb-1", children: gridSectionLabel }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground tracking-tight leading-none", children: gridHeading })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-1 mb-[3px]",
                    style: {
                      height: "1px",
                      background: "linear-gradient(to right, oklch(var(--border)), transparent)"
                    }
                  }
                )
              ]
            }
          ),
          productsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProductsSkeleton, {}) : !(products == null ? void 0 : products.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "home.products_empty_state",
              className: "flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-semibold text-foreground mb-2", children: "No products yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "Products will appear here once they've been added in the admin panel." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6", children: products.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              index: i,
              cardHint: gridCardHint
            },
            product.id.toString()
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.collections_section",
        className: "py-14 border-t border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.16 0.02 280) 0%, oklch(0.20 0.04 25 / 0.4) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "container mx-auto px-4",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col md:flex-row items-center justify-between gap-8 rounded-2xl border border-primary/20 px-8 py-10",
                style: { background: "oklch(0.14 0.015 280 / 0.7)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 shrink-0", children: ["T", "H", "W", "M"].map((letter, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center font-display font-black text-xl text-white/30 border border-border/50",
                      style: {
                        background: `oklch(${0.16 + i * 0.02} ${0.03 + i * 0.01} ${25 + i * 5})`
                      },
                      children: letter
                    },
                    letter
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center md:text-left flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2", children: "Browse by Style" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-2xl md:text-3xl text-white tracking-tight mb-2", children: "Shop Our Collections" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm mb-6 max-w-sm", children: "Explore Tees, Hoodies, Hats, and more — curated categories to help you find exactly what you're looking for." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to: "/collections",
                        "data-ocid": "home.shop_collections_cta",
                        className: "inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs px-8 py-3 rounded-md hover:bg-primary/90 transition-smooth",
                        children: [
                          "View All Collections",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.cta_section",
        className: "py-14 border-t border-border",
        style: { background: "oklch(0.18 0.02 280)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.5 },
            className: "container mx-auto px-4 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2", children: ctaLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-2xl text-white mb-3", children: ctaHeading }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-sm mb-6 max-w-sm mx-auto", children: ctaCopy }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/faq",
                  "data-ocid": "home.faq_cta",
                  className: "inline-block border border-white/20 text-white hover:bg-white/10 bg-transparent font-semibold uppercase tracking-widest text-xs px-8 py-3 rounded-md transition-smooth",
                  children: ctaButton
                }
              )
            ]
          }
        )
      }
    )
  ] });
}
export {
  HomePage as default
};

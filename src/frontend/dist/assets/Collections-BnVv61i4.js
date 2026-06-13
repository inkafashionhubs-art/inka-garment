import { j as jsxRuntimeExports, L as Link } from "./index-C1gu3GZP.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { u as useCollections } from "./useCollections-DvOWQOnX.js";
import { i as isExternalPlaceholderUrl, a as getCollectionImage } from "./productImages-IBw3bpI6.js";
import { m as motion } from "./proxy-QqVLuxOC.js";
import { G as Grid3x3 } from "./grid-3x3-riMyTPfb.js";
import { A as ArrowRight } from "./arrow-right-BsXa0dTK.js";
const COLLECTION_GRADIENTS = [
  "linear-gradient(135deg, oklch(0.18 0.04 25) 0%, oklch(0.22 0.02 280) 100%)",
  "linear-gradient(135deg, oklch(0.20 0.02 280) 0%, oklch(0.25 0.03 30) 100%)",
  "linear-gradient(135deg, oklch(0.16 0.03 30) 0%, oklch(0.20 0.01 280) 100%)",
  "linear-gradient(135deg, oklch(0.22 0.01 280) 0%, oklch(0.18 0.04 25) 100%)",
  "linear-gradient(135deg, oklch(0.18 0.02 280) 0%, oklch(0.24 0.03 30) 100%)"
];
function CollectionCard({ collection, index }) {
  var _a, _b;
  const rawUrl = (_b = (_a = collection.image) == null ? void 0 : _a.getDirectURL) == null ? void 0 : _b.call(_a);
  const imgUrl = rawUrl && !isExternalPlaceholderUrl(rawUrl) ? rawUrl : getCollectionImage(collection.name);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      "data-ocid": `collections.item.${index + 1}`,
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07, ease: "easeOut" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/collections/$id",
          params: { id: collection.id.toString() },
          "data-ocid": `collections.link.${index + 1}`,
          className: "group block rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[16/9] overflow-hidden", children: [
              imgUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: imgUrl,
                  alt: collection.name,
                  className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full h-full flex items-center justify-center",
                  style: {
                    background: COLLECTION_GRADIENTS[index % COLLECTION_GRADIENTS.length]
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-4xl md:text-5xl text-white/20 uppercase tracking-widest select-none", children: collection.name.slice(0, 1) })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-5 py-4 flex items-center justify-between gap-3",
                style: { background: "oklch(0.16 0.01 280)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base uppercase tracking-wide text-white group-hover:text-primary transition-colors duration-200 truncate", children: collection.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50 mt-0.5 line-clamp-1", children: collection.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 text-white/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 shrink-0" })
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function CollectionsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl overflow-hidden border border-border bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[16/9]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/3" })
        ] })
      ]
    },
    n
  )) });
}
function CollectionsPage() {
  const { data: collections, isLoading } = useCollections();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "collections.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        "data-ocid": "collections.hero_section",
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
                children: "Browse by Category"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.h1,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.1 },
                className: "font-display font-black text-4xl md:text-5xl text-white tracking-tight",
                children: "Shop Collections"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.2 },
                className: "text-white/50 mt-3 text-sm md:text-base max-w-md mx-auto",
                children: "Find your style across our curated categories."
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "collections.grid_section",
        className: "bg-background py-14",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CollectionsSkeleton, {}) : !(collections == null ? void 0 : collections.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "collections.empty_state",
            className: "flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { className: "w-8 h-8 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-display font-semibold text-foreground mb-2", children: "No collections yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "Collections will appear here once they have been added in the admin panel." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: collections.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          CollectionCard,
          {
            collection: c,
            index: i
          },
          c.id.toString()
        )) }) })
      }
    )
  ] });
}
export {
  CollectionsPage as default
};

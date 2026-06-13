import { d as createLucideIcon, q as useParams, j as jsxRuntimeExports, B as Button, L as Link } from "./index-C1gu3GZP.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { d as useCollection } from "./useCollections-DvOWQOnX.js";
import { m as motion } from "./proxy-QqVLuxOC.js";
import { A as ArrowLeft } from "./arrow-left-N8uAHoSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
const SAMPLE_FALLBACK = {
  "1": {
    name: "Tees",
    description: "Classic and premium T-shirts for every occasion. Our signature heavyweight cotton, bold graphics, and clean silhouettes that stand the test of time. From minimalist designs to loud statement pieces — there's a tee for every mood."
  },
  "2": {
    name: "Hoodies",
    description: "Heavyweight fleece hoodies built for warmth and style. Relaxed fit with embroidered details and reinforced construction for years of wear. The perfect layer for any season."
  },
  "3": {
    name: "Hats",
    description: "Structured caps and beanies to complete the look. Embroidered logos, premium materials, and a fit that feels custom. The finishing touch to any outfit."
  },
  "4": {
    name: "Men",
    description: "Curated fits for the modern man. Rugged, bold, and built to last. Every piece in this collection is designed with durability and style in mind — from the streets to wherever life takes you."
  },
  "5": {
    name: "Women",
    description: "Clean cuts and premium fabric in every style. Designed for comfort and character, this collection celebrates effortless style in every silhouette."
  }
};
function CollectionDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32 mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[16/7] rounded-xl mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-2/3 mb-4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" })
  ] });
}
function CollectionDetailPage() {
  var _a;
  const { id } = useParams({ from: "/collections/$id" });
  const { data: collection, isLoading } = useCollection(BigInt(id));
  const fallback = SAMPLE_FALLBACK[id];
  const displayName = (collection == null ? void 0 : collection.name) ?? (fallback == null ? void 0 : fallback.name) ?? "Collection";
  const displayDesc = (collection == null ? void 0 : collection.description) ?? (fallback == null ? void 0 : fallback.description) ?? "Explore this collection.";
  const imageUrl = ((_a = collection == null ? void 0 : collection.image) == null ? void 0 : _a.getDirectURL()) ?? null;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "collection-detail.loading_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CollectionDetailSkeleton, {}) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "collection-detail.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -12 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.35 },
        className: "mb-8",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            variant: "ghost",
            "data-ocid": "collection-detail.back_button",
            className: "text-muted-foreground hover:text-foreground -ml-2",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/collections", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
              "All Collections"
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "rounded-xl overflow-hidden mb-8 border border-border",
        children: imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: imageUrl,
            alt: displayName,
            className: "w-full aspect-[16/7] object-cover"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-full aspect-[16/7] flex items-center justify-center",
            style: {
              background: "linear-gradient(135deg, oklch(0.16 0.04 25) 0%, oklch(0.20 0.02 280) 100%)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-12 h-12 text-white/20 mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-black text-6xl text-white/10 uppercase tracking-widest select-none", children: displayName.slice(0, 1) })
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2", children: "Collection" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-4xl md:text-5xl text-foreground tracking-tight mb-4", children: displayName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl", children: displayDesc })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        className: "mt-8 pt-8 border-t border-border flex flex-wrap gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              "data-ocid": "collection-detail.shop_all_button",
              className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-wider",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Shop All Products" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              "data-ocid": "collection-detail.browse_collections_button",
              className: "border-border text-foreground hover:bg-muted/40",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/collections", children: "Browse Other Collections" })
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  CollectionDetailPage as default
};

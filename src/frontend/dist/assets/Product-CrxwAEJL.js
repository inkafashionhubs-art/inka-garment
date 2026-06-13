import { d as createLucideIcon, q as useParams, a as useRouter, s as useNavigate, u as useSiteContent, t as useCart, r as reactExports, j as jsxRuntimeExports, B as Button, v as ShoppingCart, f as ue } from "./index-C1gu3GZP.js";
import { P as ProductCarousel } from "./ProductCarousel-C8v-SPCg.js";
import { B as Badge } from "./badge-zF0PFjFh.js";
import { S as Skeleton } from "./skeleton-COYskYT6.js";
import { d as useProduct } from "./useProducts-DRTDzcN3.js";
import { i as isExternalPlaceholderUrl, g as getPlaceholderImage } from "./productImages-IBw3bpI6.js";
import { A as ArrowLeft } from "./arrow-left-N8uAHoSN.js";
import { m as motion } from "./proxy-QqVLuxOC.js";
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const NAMED_COLORS = {
  white: "#f5f5f5",
  black: "#1a1a1a",
  red: "#c0392b",
  navy: "#1a2744",
  blue: "#2563eb",
  green: "#16a34a",
  yellow: "#eab308",
  orange: "#ea580c",
  purple: "#9333ea",
  pink: "#ec4899",
  grey: "#6b7280",
  gray: "#6b7280",
  charcoal: "#374151",
  beige: "#d4b896",
  brown: "#92400e",
  teal: "#0d9488"
};
function resolveColor(color) {
  return NAMED_COLORS[color.toLowerCase()] ?? color;
}
function ProductPage() {
  const { id } = useParams({ strict: false });
  const router = useRouter();
  const navigate = useNavigate();
  const { data: site } = useSiteContent();
  const { data: product, isLoading, isError } = useProduct(BigInt(id ?? "0"));
  const { addToCart } = useCart();
  const [adding, setAdding] = reactExports.useState(false);
  const [selectedSize, setSelectedSize] = reactExports.useState(null);
  const [selectedColor, setSelectedColor] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (product) {
      if (product.enabledSizes.length > 0 && selectedSize === null) {
        setSelectedSize(product.enabledSizes[0]);
      }
      if (product.enabledColors.length > 0 && selectedColor === null) {
        setSelectedColor(product.enabledColors[0]);
      }
    }
  }, [product, selectedSize, selectedColor]);
  const backButton = (site == null ? void 0 : site.productBackButton) ?? "Back to Shop";
  const productBadge = (site == null ? void 0 : site.productBadge) ?? "T-Shirt";
  function handleAddToCart() {
    if (!product) return;
    setAdding(true);
    const rawUrl = product.image.getDirectURL();
    const imageUrl = isExternalPlaceholderUrl(rawUrl) ? getPlaceholderImage(product.name) : rawUrl;
    addToCart({
      productId: String(product.id),
      name: product.name,
      price: product.price,
      imageUrl,
      selectedSize: selectedSize ?? void 0,
      selectedColor: selectedColor ?? void 0
    });
    ue.success(`${product.name} added to cart`, {
      action: {
        label: "View Cart",
        onClick: () => navigate({ to: "/checkout" })
      }
    });
    setTimeout(() => setAdding(false), 600);
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "product.loading_state",
        className: "bg-background min-h-screen",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-5xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-32 mb-8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full aspect-[4/5] rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-2/3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
            ] })
          ] })
        ] })
      }
    );
  }
  if (isError || !product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg font-body", children: "Product not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "product.back_button",
          onClick: () => router.navigate({ to: "/" }),
          variant: "outline",
          className: "border-border text-foreground hover:bg-muted uppercase tracking-widest text-xs font-bold",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
            backButton
          ]
        }
      )
    ] });
  }
  const hasSizes = product.enabledSizes.length > 0;
  const hasColors = product.enabledColors.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "product.page", className: "bg-background min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-5xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -12 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.3 },
        className: "mb-8",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            "data-ocid": "product.back_button",
            onClick: () => router.navigate({ to: "/" }),
            type: "button",
            className: "flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" }),
              backButton
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": "product.carousel",
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.45, ease: "easeOut" },
          className: "group",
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
                title: product.name,
                large: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3", children: (site == null ? void 0 : site.productColorsCopy) ?? "Swipe or drag to see more colors" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.1, ease: "easeOut" },
          className: "flex flex-col justify-start gap-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border border-primary/25 text-xs font-bold uppercase tracking-widest w-fit px-3 py-1", children: productBadge }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h1",
                {
                  "data-ocid": "product.title",
                  className: "font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight leading-tight mb-3",
                  children: product.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary opacity-80" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    "data-ocid": "product.price",
                    className: "text-primary font-bold text-2xl",
                    children: [
                      "CA$",
                      product.price.toFixed(2)
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "product.description",
                className: "text-muted-foreground text-base leading-relaxed",
                children: product.description
              }
            ),
            hasSizes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product.sizes_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3", children: [
                "Size",
                selectedSize && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-foreground normal-case tracking-normal font-semibold", children: [
                  "— ",
                  selectedSize
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: product.enabledSizes.map((size) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `product.size_button.${size.toLowerCase()}`,
                  onClick: () => setSelectedSize(size),
                  "aria-pressed": selectedSize === size,
                  className: [
                    "w-11 h-11 rounded-md text-xs font-bold uppercase tracking-wide transition-all duration-150 border-2",
                    "bg-card text-foreground hover:border-primary/60",
                    selectedSize === size ? "border-primary text-primary" : "border-border"
                  ].join(" "),
                  style: selectedSize === size ? {
                    boxShadow: "0 0 0 2px oklch(0.5 0.22 25 / 0.25), 0 0 8px oklch(0.5 0.22 25 / 0.35)"
                  } : void 0,
                  children: size
                },
                size
              )) })
            ] }),
            hasColors && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product.colors_section", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3", children: [
                "Color",
                selectedColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-foreground normal-case tracking-normal font-semibold capitalize", children: [
                  "— ",
                  selectedColor
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: product.enabledColors.map((color) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `product.color_button.${color.toLowerCase().replace(/\s+/g, "-")}`,
                  onClick: () => setSelectedColor(color),
                  "aria-pressed": selectedColor === color,
                  "aria-label": `Color: ${color}`,
                  title: color,
                  className: "rounded-md border-2 transition-all duration-150",
                  style: {
                    backgroundColor: resolveColor(color),
                    width: selectedColor === color ? "2.5rem" : "2rem",
                    height: selectedColor === color ? "2.5rem" : "2rem",
                    borderColor: selectedColor === color ? "#000000" : "rgba(0,0,0,0.15)",
                    outline: selectedColor === color ? "2px solid #000000" : "none",
                    outlineOffset: "2px",
                    transform: selectedColor === color ? "scale(1.15)" : "scale(1)"
                  }
                },
                color
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  "data-ocid": "product.add_to_cart_button",
                  size: "lg",
                  onClick: handleAddToCart,
                  disabled: adding,
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm transition-smooth flex-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4 mr-2" }),
                    adding ? "Added!" : "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "product.checkout_button",
                  size: "lg",
                  variant: "outline",
                  onClick: () => {
                    handleAddToCart();
                    navigate({ to: "/checkout" });
                  },
                  className: "border-primary text-primary hover:bg-primary/10 font-bold uppercase tracking-widest text-sm flex-1",
                  children: "Checkout"
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  ProductPage as default
};

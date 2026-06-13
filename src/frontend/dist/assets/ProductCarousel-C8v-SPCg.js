import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, S as ShoppingBag } from "./index-C1gu3GZP.js";
import { C as ChevronRight } from "./useProducts-DRTDzcN3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
function ProductCarousel({
  images,
  title,
  large = false
}) {
  const [current, setCurrent] = reactExports.useState(0);
  const startX = reactExports.useRef(null);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (startX.current === null) return;
    const diff = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    startX.current = null;
  };
  const handleMouseDown = (e) => {
    startX.current = e.clientX;
  };
  const handleMouseUp = (e) => {
    if (startX.current === null) return;
    const diff = startX.current - e.clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    startX.current = null;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative overflow-hidden bg-muted select-none ${large ? "aspect-[4/5] rounded-2xl" : "aspect-square"}`,
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onMouseDown: handleMouseDown,
      onMouseUp: handleMouseUp,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex h-full transition-transform duration-300 ease-in-out",
            style: {
              transform: `translateX(-${current * 100}%)`,
              width: `${images.length * 100}%`
            },
            children: images.map((src, i) => {
              const key = `slide-${title}-${i}`;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full flex-shrink-0",
                  style: { width: `${100 / images.length}%` },
                  children: src ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src,
                      alt: `${title} — color ${i + 1}`,
                      className: "w-full h-full object-cover pointer-events-none",
                      draggable: false,
                      loading: i === 0 ? "eager" : "lazy"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-14 h-14 text-muted-foreground/30" }) })
                },
                key
              );
            })
          }
        ),
        images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Previous image",
              onClick: (e) => {
                e.stopPropagation();
                prev();
              },
              className: "absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-secondary/80 text-secondary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 hover:!opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Next image",
              onClick: (e) => {
                e.stopPropagation();
                next();
              },
              className: "absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-secondary/80 text-secondary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 hover:!opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            }
          )
        ] }),
        images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-10", children: images.map((_, i) => {
          const dotKey = `dot-${title}-${i}`;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": `Go to image ${i + 1}`,
              onClick: (e) => {
                e.stopPropagation();
                setCurrent(i);
              },
              className: `h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none ${i === current ? "bg-primary w-3" : "bg-white/60 w-1.5"}`
            },
            dotKey
          );
        }) })
      ]
    }
  );
}
export {
  ProductCarousel as P
};

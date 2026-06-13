import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, e as useActor, B as Button, g as createBackendActor, t as useCart, s as useNavigate, f as ue, S as ShoppingBag, y as cartKey, X } from "./index-C1gu3GZP.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, a as usePresence, b as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion } from "./proxy-QqVLuxOC.js";
import { E as ExternalLink, d as useCreateOrder, L as Label, I as Input, P as Plus, T as Trash2, S as Separator, B as Bitcoin } from "./useOrders-BRvgFLyi.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
const CRYPTO_OPTIONS = [
  {
    key: "bitcoin",
    label: "Bitcoin",
    network: "Bitcoin Network",
    symbol: "BTC",
    color: "oklch(0.72 0.15 55)",
    icon: "₿"
  },
  {
    key: "zcash",
    label: "Zcash",
    network: "Zcash Network",
    symbol: "ZEC",
    color: "oklch(0.82 0.14 85)",
    icon: "ⓩ"
  },
  {
    key: "monero",
    label: "Monero",
    network: "Monero Network",
    symbol: "XMR",
    color: "oklch(0.62 0.16 38)",
    icon: "ɱ"
  },
  {
    key: "usdc_eth",
    label: "USDC",
    network: "Ethereum (ERC-20)",
    symbol: "USDC",
    color: "oklch(0.55 0.14 240)",
    icon: "$"
  },
  {
    key: "usdt_tron",
    label: "USDT",
    network: "Tron (TRC-20)",
    symbol: "USDT",
    color: "oklch(0.60 0.16 165)",
    icon: "₮"
  },
  {
    key: "icp",
    label: "ICP",
    network: "Internet Computer",
    symbol: "ICP",
    color: "oklch(0.55 0.22 300)",
    icon: "∞"
  }
];
function CryptoPaymentForm({
  orderTotal,
  onPaymentSent
}) {
  const { actor, isFetching } = useActor(createBackendActor);
  const [config, setConfig] = reactExports.useState(null);
  const [loadingConfig, setLoadingConfig] = reactExports.useState(true);
  const [selectedKey, setSelectedKey] = reactExports.useState(
    null
  );
  const [copied, setCopied] = reactExports.useState(false);
  const [paymentSent, setPaymentSent] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    actor.getCryptoConfiguration().then((cfg) => {
      setConfig(cfg);
      setLoadingConfig(false);
    });
  }, [actor, isFetching]);
  const selectedOption = CRYPTO_OPTIONS.find((o) => o.key === selectedKey);
  const walletAddress = selectedKey ? config == null ? void 0 : config[selectedKey] : void 0;
  const handleCopy = async () => {
    if (!walletAddress) return;
    await navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const handlePaymentSent = () => {
    setPaymentSent(true);
    setTimeout(() => {
      onPaymentSent((selectedOption == null ? void 0 : selectedOption.label) ?? "crypto");
    }, 1800);
  };
  if (paymentSent) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "crypto.success_state",
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        className: "flex flex-col items-center justify-center gap-4 py-10 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-16 rounded-full flex items-center justify-center",
              style: { background: "oklch(0.55 0.22 25 / 0.12)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-8 h-8 text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground mb-1", children: "Payment Received!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Thank you for your order. We'll confirm once the transaction is verified on-chain." })
          ] })
        ]
      }
    );
  }
  if (loadingConfig) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "crypto.loading_state", className: "space-y-3 py-4", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 rounded-xl bg-muted animate-pulse" }, n)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "crypto.payment_form", className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-3", children: "Select cryptocurrency:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-2", children: CRYPTO_OPTIONS.map((opt) => {
        const addr = config == null ? void 0 : config[opt.key];
        const isAvailable = !!addr;
        const isSelected = selectedKey === opt.key;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `crypto.coin_option.${opt.symbol.toLowerCase()}`,
            disabled: !isAvailable,
            onClick: () => setSelectedKey(opt.key),
            className: [
              "flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-200",
              isSelected ? "border-primary bg-primary/10" : isAvailable ? "border-border bg-card hover:border-primary/50 hover:bg-muted/50" : "border-border/40 bg-muted/30 opacity-50 cursor-not-allowed"
            ].join(" "),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-9 h-9 rounded-full flex items-center justify-center text-base font-bold shrink-0",
                  style: {
                    background: isAvailable ? `${opt.color} / 0.15` : void 0,
                    color: isAvailable ? opt.color : void 0,
                    backgroundColor: isAvailable ? `color-mix(in oklch, ${opt.color} 15%, transparent)` : "oklch(0.5 0 0 / 0.1)"
                  },
                  children: opt.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: opt.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: opt.symbol })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: opt.network })
              ] }),
              !isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/60 shrink-0", children: "Not available" }),
              isSelected && isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5 text-primary-foreground" }) })
            ]
          },
          opt.key
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: selectedKey && walletAddress && selectedOption && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "crypto.wallet_details",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.25 },
        className: "space-y-4 pt-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 bg-card border border-border rounded-xl inline-block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(walletAddress)}&bgcolor=ffffff&color=000000&qzone=1`,
              alt: `${selectedOption.label} wallet QR code`,
              width: 180,
              height: 180,
              className: "rounded-lg block"
            }
          ) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide", children: [
              selectedOption.label,
              " Wallet Address (",
              selectedOption.network,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-stretch gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 bg-muted/60 border border-border rounded-lg px-3 py-2.5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "crypto.wallet_address",
                  className: "font-mono text-xs text-foreground break-all leading-relaxed",
                  children: walletAddress
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  "data-ocid": "crypto.copy_address_button",
                  variant: "outline",
                  size: "icon",
                  onClick: handleCopy,
                  "aria-label": "Copy wallet address",
                  className: "shrink-0 border-border hover:border-primary/60 h-auto aspect-square",
                  children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded-xl border p-4 text-sm space-y-1",
              style: {
                borderColor: "oklch(0.55 0.22 25 / 0.3)",
                background: "oklch(0.55 0.22 25 / 0.06)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground", children: [
                    "Send the equivalent of",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold", children: [
                      "CA$",
                      orderTotal.toFixed(2)
                    ] }),
                    " ",
                    "in ",
                    selectedOption.symbol
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs leading-relaxed", children: [
                    "Your order total is in Canadian dollars. Please convert to",
                    " ",
                    selectedOption.symbol,
                    " at the current market rate and send the exact equivalent to the address above. We'll confirm your order once the transaction is verified."
                  ] })
                ] })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "crypto.confirm_payment_button",
              size: "lg",
              className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm",
              onClick: handlePaymentSent,
              children: "I've Sent the Payment"
            }
          )
        ]
      },
      selectedKey
    ) })
  ] });
}
function formatAddress(c) {
  return `${c.street}
${c.city}, ${c.province} ${c.postalCode}
${c.country}`;
}
function CheckoutPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();
  const { actor } = useActor(createBackendActor);
  const createOrder = useCreateOrder();
  const [paymentMethod, setPaymentMethod] = reactExports.useState("card");
  const [isPlacingOrder, setIsPlacingOrder] = reactExports.useState(false);
  const [orderSuccess, setOrderSuccess] = reactExports.useState(false);
  const [stripePolling, setStripePolling] = reactExports.useState(false);
  const pollingStarted = reactExports.useRef(false);
  const createOrderRef = reactExports.useRef(createOrder.mutateAsync);
  const clearCartRef = reactExports.useRef(clearCart);
  reactExports.useEffect(() => {
    createOrderRef.current = createOrder.mutateAsync;
  });
  reactExports.useEffect(() => {
    clearCartRef.current = clearCart;
  });
  const [customer, setCustomer] = reactExports.useState({
    fullName: "",
    email: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Canada"
  });
  const searchParams = new URLSearchParams(window.location.search);
  const returnedSessionId = searchParams.get("session_id");
  reactExports.useEffect(() => {
    if (!returnedSessionId || !actor || pollingStarted.current) return;
    const saved = sessionStorage.getItem("stripe_pending_order");
    if (!saved) return;
    pollingStarted.current = true;
    setStripePolling(true);
    let attempts = 0;
    const maxAttempts = 12;
    const interval = setInterval(async () => {
      attempts++;
      try {
        const result = await actor.getStripeSessionStatus(returnedSessionId);
        if (result.__kind__ === "completed") {
          clearInterval(interval);
          const pending = JSON.parse(saved);
          sessionStorage.removeItem("stripe_pending_order");
          try {
            await createOrderRef.current({
              customerName: pending.customerName,
              customerEmail: pending.customerEmail,
              customerAddress: pending.customerAddress,
              items: pending.items.map((i) => ({
                ...i,
                quantity: BigInt(i.quantity)
              })),
              totalCAD: pending.totalCAD,
              paymentMethod: "stripe",
              paymentStatus: "paid"
            });
          } catch {
          }
          clearCartRef.current();
          setStripePolling(false);
          setOrderSuccess(true);
        } else if (result.__kind__ === "failed" || attempts >= maxAttempts) {
          clearInterval(interval);
          sessionStorage.removeItem("stripe_pending_order");
          setStripePolling(false);
          ue.error(
            "Payment could not be confirmed. Please contact support if you were charged."
          );
        }
      } catch {
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setStripePolling(false);
        }
      }
    }, 5e3);
    return () => clearInterval(interval);
  }, [returnedSessionId, actor]);
  const customerComplete = !!(customer.fullName.trim() && customer.email.trim() && customer.street.trim() && customer.city.trim() && customer.province.trim() && customer.postalCode.trim() && customer.country.trim());
  const setField = (field) => (e) => setCustomer((prev) => ({ ...prev, [field]: e.target.value }));
  const buildOrderItems = () => items.map((item) => ({
    productId: String(item.productId),
    productName: item.name,
    variantSize: item.selectedSize ?? "",
    variantColor: item.selectedColor ?? "",
    quantity: BigInt(item.quantity),
    priceCAD: item.price
  }));
  const handleStripeCheckout = async () => {
    if (!actor || items.length === 0) return;
    if (!customerComplete) {
      ue.error("Please fill in your shipping information first.");
      return;
    }
    setIsPlacingOrder(true);
    try {
      const pendingOrder = {
        customerName: customer.fullName,
        customerEmail: customer.email,
        customerAddress: formatAddress(customer),
        items: items.map((item) => ({
          productId: String(item.productId),
          productName: item.name,
          variantSize: item.selectedSize ?? "",
          variantColor: item.selectedColor ?? "",
          quantity: item.quantity,
          priceCAD: item.price
        })),
        totalCAD: totalPrice
      };
      sessionStorage.setItem(
        "stripe_pending_order",
        JSON.stringify(pendingOrder)
      );
      const sessionItems = items.map((item) => ({
        name: item.name,
        description: item.name,
        productId: BigInt(item.productId),
        quantity: BigInt(item.quantity),
        priceCAD: item.price
      }));
      const url = await actor.createCheckoutSession(sessionItems);
      if (url == null ? void 0 : url.startsWith("http")) {
        window.location.href = url;
      } else {
        sessionStorage.removeItem("stripe_pending_order");
        ue.error("Could not create checkout session. Please try again.");
        setIsPlacingOrder(false);
      }
    } catch {
      sessionStorage.removeItem("stripe_pending_order");
      ue.error("Payment failed. Please try again.");
      setIsPlacingOrder(false);
    }
  };
  const handleCryptoPaymentSent = async (cryptoName) => {
    try {
      await createOrder.mutateAsync({
        customerName: customer.fullName,
        customerEmail: customer.email,
        customerAddress: formatAddress(customer),
        items: buildOrderItems(),
        totalCAD: totalPrice,
        paymentMethod: cryptoName,
        paymentStatus: "pending"
      });
    } catch {
    }
    clearCart();
    setOrderSuccess(true);
  };
  if (stripePolling) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "checkout.stripe_confirming",
        className: "bg-background min-h-screen flex items-center justify-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.45 },
            className: "flex flex-col items-center gap-6 text-center max-w-sm px-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-20 h-20 rounded-full flex items-center justify-center",
                  style: { background: "oklch(0.55 0.22 25 / 0.12)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 border-2 border-primary border-t-transparent rounded-full animate-spin" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Confirming Payment…" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Please wait while we confirm your payment with Stripe." })
              ] })
            ]
          }
        )
      }
    );
  }
  if (orderSuccess) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "checkout.order_success",
        className: "bg-background min-h-screen flex items-center justify-center",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.45 },
            className: "flex flex-col items-center gap-6 text-center max-w-sm px-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-20 h-20 rounded-full flex items-center justify-center",
                  style: { background: "oklch(0.55 0.22 25 / 0.12)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-9 h-9 text-primary" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Order Received!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Thank you for your purchase. We'll confirm your order once the crypto payment is verified on-chain." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  "data-ocid": "checkout.continue_shopping_button",
                  onClick: () => navigate({ to: "/" }),
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm",
                  children: "Continue Shopping"
                }
              )
            ]
          }
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "checkout.page", className: "bg-background min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35 },
        className: "mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight", children: "Your Cart" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 font-body", children: items.length === 0 ? "Your cart is empty." : `${items.length} ${items.length === 1 ? "item" : "items"} in your cart` })
        ]
      }
    ),
    items.length === 0 ? (
      /* ── Empty state ── */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": "checkout.empty_state",
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.4 },
          className: "flex flex-col items-center justify-center py-24 gap-6 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-20 h-20 rounded-full flex items-center justify-center",
                style: { background: "oklch(0.55 0.22 25 / 0.12)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-9 h-9 text-primary" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Nothing here yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Add some T-shirts to your cart and they'll show up here." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "checkout.continue_shopping_button",
                onClick: () => navigate({ to: "/" }),
                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm",
                children: "Browse T-Shirts"
              }
            )
          ]
        }
      )
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            "data-ocid": "checkout.customer_info",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35 },
            className: "bg-card border border-border rounded-xl p-5 space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "Shipping Information" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "fullName",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "Full Name *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "fullName",
                      "data-ocid": "checkout.customer_name_input",
                      value: customer.fullName,
                      onChange: setField("fullName"),
                      placeholder: "Jane Smith",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "email",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "Email Address *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "email",
                      type: "email",
                      "data-ocid": "checkout.customer_email_input",
                      value: customer.email,
                      onChange: setField("email"),
                      placeholder: "jane@example.com",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "street",
                    className: "text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                      " Street Address *"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "street",
                    "data-ocid": "checkout.customer_street_input",
                    value: customer.street,
                    onChange: setField("street"),
                    placeholder: "123 Main Street",
                    className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 sm:col-span-1 space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "city",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "City *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "city",
                      "data-ocid": "checkout.customer_city_input",
                      value: customer.city,
                      onChange: setField("city"),
                      placeholder: "Toronto",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "province",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "Province *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "province",
                      "data-ocid": "checkout.customer_province_input",
                      value: customer.province,
                      onChange: setField("province"),
                      placeholder: "ON",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "postalCode",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "Postal Code *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "postalCode",
                      "data-ocid": "checkout.customer_postal_input",
                      value: customer.postalCode,
                      onChange: setField("postalCode"),
                      placeholder: "M5V 2T6",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "country",
                      className: "text-xs text-muted-foreground uppercase tracking-wide",
                      children: "Country *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "country",
                      "data-ocid": "checkout.customer_country_input",
                      value: customer.country,
                      onChange: setField("country"),
                      placeholder: "Canada",
                      className: "bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    }
                  )
                ] })
              ] }),
              !customerComplete && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/80", children: "* All fields required before payment" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
          items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              "data-ocid": `checkout.item.${idx + 1}`,
              initial: { opacity: 0, x: -16 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.3, delay: idx * 0.07 },
              className: "bg-card border border-border rounded-xl p-4 flex items-center gap-4",
              children: [
                item.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.imageUrl,
                    alt: item.name,
                    className: "w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-border"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-6 h-6 text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground truncate", children: item.name }),
                  (item.selectedSize || item.selectedColor) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                    item.selectedSize && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-medium uppercase tracking-wide", children: item.selectedSize }),
                    item.selectedColor && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block w-3 h-3 rounded-full border border-border flex-shrink-0",
                          style: {
                            backgroundColor: item.selectedColor.replace(
                              /\s+/g,
                              ""
                            )
                          }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "capitalize", children: item.selectedColor })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-bold text-sm mt-0.5", children: [
                    "CA$",
                    item.price.toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": `checkout.quantity_decrease.${idx + 1}`,
                      "aria-label": "Decrease quantity",
                      onClick: () => updateQuantity(cartKey(item), item.quantity - 1),
                      className: "w-7 h-7 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors duration-150",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 text-center text-sm font-bold text-foreground tabular-nums", children: item.quantity }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": `checkout.quantity_increase.${idx + 1}`,
                      "aria-label": "Increase quantity",
                      onClick: () => updateQuantity(cartKey(item), item.quantity + 1),
                      className: "w-7 h-7 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors duration-150",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-bold text-sm w-16 text-right tabular-nums hidden sm:block", children: [
                  "CA$",
                  (item.price * item.quantity).toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `checkout.remove_item.${idx + 1}`,
                    "aria-label": `Remove ${item.name}`,
                    onClick: () => removeFromCart(cartKey(item)),
                    className: "text-muted-foreground hover:text-primary transition-colors duration-150 p-1 ml-1",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                  }
                )
              ]
            },
            cartKey(item)
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "checkout.clear_cart_button",
              onClick: clearCart,
              className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors duration-150",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                "Clear cart"
              ]
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          "data-ocid": "checkout.order_summary",
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.15 },
          className: "bg-card border border-border rounded-xl p-6 flex flex-col gap-4 h-fit lg:sticky lg:top-24",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 text-sm", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate mr-2", children: [
                    item.name,
                    " × ",
                    item.quantity
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums flex-shrink-0", children: [
                    "CA$",
                    (item.price * item.quantity).toFixed(2)
                  ] })
                ]
              },
              cartKey(item)
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-bold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  "data-ocid": "checkout.total_price",
                  className: "text-primary text-lg tabular-nums",
                  children: [
                    "CA$",
                    totalPrice.toFixed(2)
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Shipping calculated at checkout." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-3", children: "Payment method:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "checkout.payment_method.card",
                    onClick: () => setPaymentMethod("card"),
                    className: [
                      "flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all duration-200",
                      paymentMethod === "card" ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    ].join(" "),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Credit Card" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "checkout.payment_method.crypto",
                    onClick: () => setPaymentMethod("crypto"),
                    className: [
                      "flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all duration-200",
                      paymentMethod === "crypto" ? "border-primary bg-primary/10 text-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    ].join(" "),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Bitcoin, { className: "w-5 h-5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Crypto" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: paymentMethod === "card" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -6 },
                transition: { duration: 0.2 },
                className: "space-y-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      "data-ocid": "checkout.place_order_button",
                      size: "lg",
                      disabled: isPlacingOrder || !customerComplete,
                      className: "bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm w-full disabled:opacity-40",
                      onClick: handleStripeCheckout,
                      children: isPlacingOrder ? "Redirecting…" : "Pay with Card"
                    }
                  ),
                  !customerComplete && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Enter shipping info above to continue" })
                ]
              },
              "card"
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 6 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -6 },
                transition: { duration: 0.2 },
                children: !customerComplete ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-3", children: "Enter your shipping info above to continue" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CryptoPaymentForm,
                  {
                    orderTotal: totalPrice,
                    onPaymentSent: handleCryptoPaymentSent
                  }
                )
              },
              "crypto"
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "checkout.continue_shopping_button",
                variant: "outline",
                size: "sm",
                onClick: () => navigate({ to: "/" }),
                className: "border-border text-foreground hover:bg-muted w-full font-medium",
                children: "Continue Shopping"
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}
export {
  CheckoutPage as default
};

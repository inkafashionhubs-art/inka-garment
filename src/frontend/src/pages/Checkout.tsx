import CryptoPaymentForm from "@/components/CryptoPaymentForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cartKey, useCart } from "@/context/CartContext";
import { useCreateOrder } from "@/hooks/useOrders";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Bitcoin,
  CreditCard,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type PaymentMethod = "card" | "crypto";

interface CustomerInfo {
  fullName: string;
  email: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
}

function formatAddress(c: CustomerInfo) {
  return `${c.street}\n${c.city}, ${c.province} ${c.postalCode}\n${c.country}`;
}

// ─── Checkout Page ────────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();
  const navigate = useNavigate();
  const { actor } = useActor(createBackendActor);
  const createOrder = useCreateOrder();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [stripePolling, setStripePolling] = useState(false);
  const pollingStarted = useRef(false);
  const createOrderRef = useRef(createOrder.mutateAsync);
  const clearCartRef = useRef(clearCart);
  useEffect(() => {
    createOrderRef.current = createOrder.mutateAsync;
  });
  useEffect(() => {
    clearCartRef.current = clearCart;
  });

  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: "",
    email: "",
    street: "",
    city: "",
    province: "",
    postalCode: "",
    country: "Canada",
  });

  // ── Restore customer/cart from sessionStorage on Stripe return ──────────
  const searchParams = new URLSearchParams(window.location.search);
  const returnedSessionId = searchParams.get("session_id");

  // Poll Stripe session status and create order on confirmed return
  useEffect(() => {
    if (!returnedSessionId || !actor || pollingStarted.current) return;

    const saved = sessionStorage.getItem("stripe_pending_order");
    if (!saved) return;

    pollingStarted.current = true;
    setStripePolling(true);

    let attempts = 0;
    const maxAttempts = 12; // ~60s
    const interval = setInterval(async () => {
      attempts++;
      try {
        const result = await actor.getStripeSessionStatus(returnedSessionId);
        if (result.__kind__ === "completed") {
          clearInterval(interval);
          const pending = JSON.parse(saved) as {
            customerName: string;
            customerEmail: string;
            customerAddress: string;
            items: Array<{
              productId: string;
              productName: string;
              variantSize: string;
              variantColor: string;
              quantity: number;
              priceCAD: number;
            }>;
            totalCAD: number;
          };
          sessionStorage.removeItem("stripe_pending_order");
          try {
            await createOrderRef.current({
              customerName: pending.customerName,
              customerEmail: pending.customerEmail,
              customerAddress: pending.customerAddress,
              items: pending.items.map((i) => ({
                ...i,
                quantity: BigInt(i.quantity),
              })),
              totalCAD: pending.totalCAD,
              paymentMethod: "stripe",
              paymentStatus: "paid",
            });
          } catch {
            // Order creation failed — still show success so user isn't confused
          }
          clearCartRef.current();
          setStripePolling(false);
          setOrderSuccess(true);
        } else if (result.__kind__ === "failed" || attempts >= maxAttempts) {
          clearInterval(interval);
          sessionStorage.removeItem("stripe_pending_order");
          setStripePolling(false);
          toast.error(
            "Payment could not be confirmed. Please contact support if you were charged.",
          );
        }
      } catch {
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setStripePolling(false);
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [returnedSessionId, actor]);

  const customerComplete = !!(
    customer.fullName.trim() &&
    customer.email.trim() &&
    customer.street.trim() &&
    customer.city.trim() &&
    customer.province.trim() &&
    customer.postalCode.trim() &&
    customer.country.trim()
  );

  const setField =
    (field: keyof CustomerInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setCustomer((prev) => ({ ...prev, [field]: e.target.value }));

  const buildOrderItems = () =>
    items.map((item) => ({
      productId: String(item.productId),
      productName: item.name,
      variantSize: item.selectedSize ?? "",
      variantColor: item.selectedColor ?? "",
      quantity: BigInt(item.quantity),
      priceCAD: item.price,
    }));

  const handleStripeCheckout = async () => {
    if (!actor || items.length === 0) return;
    if (!customerComplete) {
      toast.error("Please fill in your shipping information first.");
      return;
    }
    setIsPlacingOrder(true);
    try {
      // Save customer + cart data so we can create the order after Stripe confirms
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
          priceCAD: item.price,
        })),
        totalCAD: totalPrice,
      };
      sessionStorage.setItem(
        "stripe_pending_order",
        JSON.stringify(pendingOrder),
      );

      const sessionItems = items.map((item) => ({
        name: item.name,
        description: item.name,
        productId: BigInt(item.productId),
        quantity: BigInt(item.quantity),
        priceCAD: item.price,
      }));
      const url = await actor.createCheckoutSession(sessionItems);
      if (url?.startsWith("http")) {
        window.location.href = url;
      } else {
        sessionStorage.removeItem("stripe_pending_order");
        toast.error("Could not create checkout session. Please try again.");
        setIsPlacingOrder(false);
      }
    } catch {
      sessionStorage.removeItem("stripe_pending_order");
      toast.error("Payment failed. Please try again.");
      setIsPlacingOrder(false);
    }
  };

  const handleCryptoPaymentSent = async (cryptoName: string) => {
    try {
      await createOrder.mutateAsync({
        customerName: customer.fullName,
        customerEmail: customer.email,
        customerAddress: formatAddress(customer),
        items: buildOrderItems(),
        totalCAD: totalPrice,
        paymentMethod: cryptoName,
        paymentStatus: "pending",
      });
    } catch {
      // Non-blocking — success flow continues
    }
    clearCart();
    setOrderSuccess(true);
  };

  // ── Stripe return polling screen ─────────────────────────────────────────
  if (stripePolling) {
    return (
      <div
        data-ocid="checkout.stripe_confirming"
        className="bg-background min-h-screen flex items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-6 text-center max-w-sm px-6"
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: "oklch(0.55 0.22 25 / 0.12)" }}
          >
            <div className="w-9 h-9 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">
              Confirming Payment…
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Please wait while we confirm your payment with Stripe.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Order success state ──────────────────────────────────────────────────
  if (orderSuccess) {
    return (
      <div
        data-ocid="checkout.order_success"
        className="bg-background min-h-screen flex items-center justify-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-6 text-center max-w-sm px-6"
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: "oklch(0.55 0.22 25 / 0.12)" }}
          >
            <ShoppingBag className="w-9 h-9 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">
              Order Received!
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Thank you for your purchase. We'll confirm your order once the
              crypto payment is verified on-chain.
            </p>
          </div>
          <Button
            data-ocid="checkout.continue_shopping_button"
            onClick={() => navigate({ to: "/" })}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm"
          >
            Continue Shopping
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div data-ocid="checkout.page" className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8"
        >
          <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight">
            Your Cart
          </h1>
          <p className="text-muted-foreground mt-1 font-body">
            {items.length === 0
              ? "Your cart is empty."
              : `${items.length} ${items.length === 1 ? "item" : "items"} in your cart`}
          </p>
        </motion.div>

        {items.length === 0 ? (
          /* ── Empty state ── */
          <motion.div
            data-ocid="checkout.empty_state"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-24 gap-6 text-center"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.55 0.22 25 / 0.12)" }}
            >
              <ShoppingBag className="w-9 h-9 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-xl text-foreground mb-2">
                Nothing here yet
              </p>
              <p className="text-muted-foreground text-sm max-w-xs">
                Add some T-shirts to your cart and they'll show up here.
              </p>
            </div>
            <Button
              data-ocid="checkout.continue_shopping_button"
              onClick={() => navigate({ to: "/" })}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm"
            >
              Browse T-Shirts
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Left column: customer info + cart items ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* ── Shipping info form ── */}
              <motion.div
                data-ocid="checkout.customer_info"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="bg-card border border-border rounded-xl p-5 space-y-4"
              >
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-primary" />
                  <h2 className="font-display font-bold text-base text-foreground">
                    Shipping Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label
                      htmlFor="fullName"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      data-ocid="checkout.customer_name_input"
                      value={customer.fullName}
                      onChange={setField("fullName")}
                      placeholder="Jane Smith"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="email"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      data-ocid="checkout.customer_email_input"
                      value={customer.email}
                      onChange={setField("email")}
                      placeholder="jane@example.com"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label
                    htmlFor="street"
                    className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1"
                  >
                    <MapPin className="w-3 h-3" /> Street Address *
                  </Label>
                  <Input
                    id="street"
                    data-ocid="checkout.customer_street_input"
                    value={customer.street}
                    onChange={setField("street")}
                    placeholder="123 Main Street"
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="col-span-2 sm:col-span-1 space-y-1">
                    <Label
                      htmlFor="city"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      City *
                    </Label>
                    <Input
                      id="city"
                      data-ocid="checkout.customer_city_input"
                      value={customer.city}
                      onChange={setField("city")}
                      placeholder="Toronto"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="province"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      Province *
                    </Label>
                    <Input
                      id="province"
                      data-ocid="checkout.customer_province_input"
                      value={customer.province}
                      onChange={setField("province")}
                      placeholder="ON"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="postalCode"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      Postal Code *
                    </Label>
                    <Input
                      id="postalCode"
                      data-ocid="checkout.customer_postal_input"
                      value={customer.postalCode}
                      onChange={setField("postalCode")}
                      placeholder="M5V 2T6"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="country"
                      className="text-xs text-muted-foreground uppercase tracking-wide"
                    >
                      Country *
                    </Label>
                    <Input
                      id="country"
                      data-ocid="checkout.customer_country_input"
                      value={customer.country}
                      onChange={setField("country")}
                      placeholder="Canada"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground/60"
                    />
                  </div>
                </div>

                {!customerComplete && (
                  <p className="text-xs text-muted-foreground/80">
                    * All fields required before payment
                  </p>
                )}
              </motion.div>

              {/* ── Cart items ── */}
              <div className="flex flex-col gap-4">
                {items.map((item, idx) => (
                  <motion.div
                    key={cartKey(item)}
                    data-ocid={`checkout.item.${idx + 1}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.07 }}
                    className="bg-card border border-border rounded-xl p-4 flex items-center gap-4"
                  >
                    {/* Image */}
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-border"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <ShoppingBag className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-foreground truncate">
                        {item.name}
                      </p>
                      {(item.selectedSize || item.selectedColor) && (
                        <div className="flex items-center gap-2 mt-0.5">
                          {item.selectedSize && (
                            <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-medium uppercase tracking-wide">
                              {item.selectedSize}
                            </span>
                          )}
                          {item.selectedColor && (
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <span
                                className="inline-block w-3 h-3 rounded-full border border-border flex-shrink-0"
                                style={{
                                  backgroundColor: item.selectedColor.replace(
                                    /\s+/g,
                                    "",
                                  ),
                                }}
                              />
                              <span className="capitalize">
                                {item.selectedColor}
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                      <p className="text-primary font-bold text-sm mt-0.5">
                        CA${item.price.toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-ocid={`checkout.quantity_decrease.${idx + 1}`}
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(cartKey(item), item.quantity - 1)
                        }
                        className="w-7 h-7 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors duration-150"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-foreground tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        data-ocid={`checkout.quantity_increase.${idx + 1}`}
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(cartKey(item), item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-colors duration-150"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Line total */}
                    <p className="text-foreground font-bold text-sm w-16 text-right tabular-nums hidden sm:block">
                      CA${(item.price * item.quantity).toFixed(2)}
                    </p>

                    {/* Remove */}
                    <button
                      type="button"
                      data-ocid={`checkout.remove_item.${idx + 1}`}
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeFromCart(cartKey(item))}
                      className="text-muted-foreground hover:text-primary transition-colors duration-150 p-1 ml-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}

                {/* Clear cart */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    data-ocid="checkout.clear_cart_button"
                    onClick={clearCart}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors duration-150"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear cart
                  </button>
                </div>
              </div>
            </div>

            {/* ── Order summary ── */}
            <motion.div
              data-ocid="checkout.order_summary"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="bg-card border border-border rounded-xl p-6 flex flex-col gap-4 h-fit lg:sticky lg:top-24"
            >
              <h2 className="font-display font-bold text-lg text-foreground">
                Order Summary
              </h2>

              <div className="flex flex-col gap-2 text-sm">
                {items.map((item) => (
                  <div
                    key={cartKey(item)}
                    className="flex justify-between text-muted-foreground"
                  >
                    <span className="truncate mr-2">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="tabular-nums flex-shrink-0">
                      CA${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between font-bold text-foreground">
                <span className="font-display">Total</span>
                <span
                  data-ocid="checkout.total_price"
                  className="text-primary text-lg tabular-nums"
                >
                  CA${totalPrice.toFixed(2)}
                </span>
              </div>

              <p className="text-xs text-muted-foreground">
                Shipping calculated at checkout.
              </p>

              <Separator />

              {/* Payment method selector */}
              <div>
                <p className="text-sm font-medium text-foreground mb-3">
                  Payment method:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-ocid="checkout.payment_method.card"
                    onClick={() => setPaymentMethod("card")}
                    className={[
                      "flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all duration-200",
                      paymentMethod === "card"
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground",
                    ].join(" ")}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-xs">Credit Card</span>
                  </button>
                  <button
                    type="button"
                    data-ocid="checkout.payment_method.crypto"
                    onClick={() => setPaymentMethod("crypto")}
                    className={[
                      "flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all duration-200",
                      paymentMethod === "crypto"
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground",
                    ].join(" ")}
                  >
                    <Bitcoin className="w-5 h-5" />
                    <span className="text-xs">Crypto</span>
                  </button>
                </div>
              </div>

              {/* Payment content */}
              <AnimatePresence mode="wait">
                {paymentMethod === "card" ? (
                  <motion.div
                    key="card"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <Button
                      data-ocid="checkout.place_order_button"
                      size="lg"
                      disabled={isPlacingOrder || !customerComplete}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm w-full disabled:opacity-40"
                      onClick={handleStripeCheckout}
                    >
                      {isPlacingOrder ? "Redirecting\u2026" : "Pay with Card"}
                    </Button>
                    {!customerComplete && (
                      <p className="text-xs text-muted-foreground text-center">
                        Enter shipping info above to continue
                      </p>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="crypto"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    {!customerComplete ? (
                      <p className="text-xs text-muted-foreground text-center py-3">
                        Enter your shipping info above to continue
                      </p>
                    ) : (
                      <CryptoPaymentForm
                        orderTotal={totalPrice}
                        onPaymentSent={handleCryptoPaymentSent}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                data-ocid="checkout.continue_shopping_button"
                variant="outline"
                size="sm"
                onClick={() => navigate({ to: "/" })}
                className="border-border text-foreground hover:bg-muted w-full font-medium"
              >
                Continue Shopping
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

import { ProductCarousel } from "@/components/ProductCarousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/CartContext";
import { useProduct } from "@/hooks/useProducts";
import { useSiteContent } from "@/hooks/useSiteContent";
import {
  getPlaceholderImage,
  isExternalPlaceholderUrl,
} from "@/lib/productImages";
import { useNavigate, useParams, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ShoppingCart, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Color helpers ────────────────────────────────────────────────────────────

const NAMED_COLORS: Record<string, string> = {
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
  teal: "#0d9488",
};

function resolveColor(color: string): string {
  return NAMED_COLORS[color.toLowerCase()] ?? color;
}

// ─── Product Detail Page ──────────────────────────────────────────────────────

export default function ProductPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const router = useRouter();
  const navigate = useNavigate();
  const { data: site } = useSiteContent();
  const { data: product, isLoading, isError } = useProduct(BigInt(id ?? "0"));
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // Pre-select first enabled size/color when product loads
  useEffect(() => {
    if (product) {
      if (product.enabledSizes.length > 0 && selectedSize === null) {
        setSelectedSize(product.enabledSizes[0]);
      }
      if (product.enabledColors.length > 0 && selectedColor === null) {
        setSelectedColor(product.enabledColors[0]);
      }
    }
  }, [product, selectedSize, selectedColor]);

  const backButton = site?.productBackButton ?? "Back to Shop";
  const productBadge = site?.productBadge ?? "T-Shirt";

  function handleAddToCart() {
    if (!product) return;
    setAdding(true);
    const rawUrl = product.image.getDirectURL();
    const imageUrl = isExternalPlaceholderUrl(rawUrl)
      ? getPlaceholderImage(product.name)
      : rawUrl;
    addToCart({
      productId: String(product.id),
      name: product.name,
      price: product.price,
      imageUrl,
      selectedSize: selectedSize ?? undefined,
      selectedColor: selectedColor ?? undefined,
    });
    toast.success(`${product.name} added to cart`, {
      action: {
        label: "View Cart",
        onClick: () => navigate({ to: "/checkout" }),
      },
    });
    setTimeout(() => setAdding(false), 600);
  }

  if (isLoading) {
    return (
      <div
        data-ocid="product.loading_state"
        className="bg-background min-h-screen"
      >
        <div className="container mx-auto px-4 py-10 max-w-5xl">
          <Skeleton className="h-6 w-32 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <Skeleton className="w-full aspect-[4/5] rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
        <p className="text-muted-foreground text-lg font-body">
          Product not found.
        </p>
        <Button
          data-ocid="product.back_button"
          onClick={() => router.navigate({ to: "/" })}
          variant="outline"
          className="border-border text-foreground hover:bg-muted uppercase tracking-widest text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {backButton}
        </Button>
      </div>
    );
  }

  const hasSizes = product.enabledSizes.length > 0;
  const hasColors = product.enabledColors.length > 0;

  return (
    <div data-ocid="product.page" className="bg-background min-h-screen">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        {/* Back nav */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <button
            data-ocid="product.back_button"
            onClick={() => router.navigate({ to: "/" })}
            type="button"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200" />
            {backButton}
          </button>
        </motion.div>

        {/* Product layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Carousel */}
          <motion.div
            data-ocid="product.carousel"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="group"
          >
            <ProductCarousel
              images={(() => {
                const raw = product.image.getDirectURL();
                return [
                  isExternalPlaceholderUrl(raw)
                    ? getPlaceholderImage(product.name)
                    : raw,
                ];
              })()}
              title={product.name}
              large
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              {site?.productColorsCopy ?? "Swipe or drag to see more colors"}
            </p>
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col justify-start gap-6"
          >
            {/* Badge */}
            <Badge className="bg-primary/15 text-primary border border-primary/25 text-xs font-bold uppercase tracking-widest w-fit px-3 py-1">
              {productBadge}
            </Badge>

            {/* Title */}
            <div>
              <h1
                data-ocid="product.title"
                className="font-display font-bold text-3xl md:text-4xl text-foreground tracking-tight leading-tight mb-3"
              >
                {product.name}
              </h1>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary opacity-80" />
                <span
                  data-ocid="product.price"
                  className="text-primary font-bold text-2xl"
                >
                  CA${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Description */}
            <p
              data-ocid="product.description"
              className="text-muted-foreground text-base leading-relaxed"
            >
              {product.description}
            </p>

            {/* Size selector */}
            {hasSizes && (
              <div data-ocid="product.sizes_section">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Size
                  {selectedSize && (
                    <span className="ml-2 text-foreground normal-case tracking-normal font-semibold">
                      — {selectedSize}
                    </span>
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.enabledSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      data-ocid={`product.size_button.${size.toLowerCase()}`}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      className={[
                        "w-11 h-11 rounded-md text-xs font-bold uppercase tracking-wide transition-all duration-150 border-2",
                        "bg-card text-foreground hover:border-primary/60",
                        selectedSize === size
                          ? "border-primary text-primary"
                          : "border-border",
                      ].join(" ")}
                      style={
                        selectedSize === size
                          ? {
                              boxShadow:
                                "0 0 0 2px oklch(0.5 0.22 25 / 0.25), 0 0 8px oklch(0.5 0.22 25 / 0.35)",
                            }
                          : undefined
                      }
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color selector */}
            {hasColors && (
              <div data-ocid="product.colors_section">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                  Color
                  {selectedColor && (
                    <span className="ml-2 text-foreground normal-case tracking-normal font-semibold capitalize">
                      — {selectedColor}
                    </span>
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.enabledColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      data-ocid={`product.color_button.${color.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={selectedColor === color}
                      aria-label={`Color: ${color}`}
                      title={color}
                      className="rounded-md border-2 transition-all duration-150"
                      style={{
                        backgroundColor: resolveColor(color),
                        width: selectedColor === color ? "2.5rem" : "2rem",
                        height: selectedColor === color ? "2.5rem" : "2rem",
                        borderColor:
                          selectedColor === color
                            ? "#000000"
                            : "rgba(0,0,0,0.15)",
                        outline:
                          selectedColor === color
                            ? "2px solid #000000"
                            : "none",
                        outlineOffset: "2px",
                        transform:
                          selectedColor === color ? "scale(1.15)" : "scale(1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                data-ocid="product.add_to_cart_button"
                size="lg"
                onClick={handleAddToCart}
                disabled={adding}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm transition-smooth flex-1"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                {adding ? "Added!" : "Add to Cart"}
              </Button>
              <Button
                data-ocid="product.checkout_button"
                size="lg"
                variant="outline"
                onClick={() => {
                  handleAddToCart();
                  navigate({ to: "/checkout" });
                }}
                className="border-primary text-primary hover:bg-primary/10 font-bold uppercase tracking-widest text-sm flex-1"
              >
                Checkout
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

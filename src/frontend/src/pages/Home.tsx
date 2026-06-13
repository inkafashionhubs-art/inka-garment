import type { Product } from "@/backend";
import { ProductCarousel } from "@/components/ProductCarousel";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/useProducts";
import { useSiteContent } from "@/hooks/useSiteContent";
import {
  getPlaceholderImage,
  isExternalPlaceholderUrl,
} from "@/lib/productImages";
import { Link, useRouter } from "@tanstack/react-router";
import { ArrowRight, Package } from "lucide-react";
import { motion } from "motion/react";

// ─── Hero ─────────────────────────────────────────────────────────────────────

interface HeroProps {
  badge: string;
  title: string;
  tagline: string;
}

function Hero({ badge, title, tagline }: HeroProps) {
  return (
    <section
      data-ocid="home.hero_section"
      className="relative flex items-center justify-center min-h-[480px] md:min-h-[560px] overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-industrial.dim_1600x600.jpg')",
        }}
      />
      {/* Dark overlay with red tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.10 0.01 280 / 0.88) 0%, oklch(0.16 0.02 280 / 0.80) 60%, oklch(0.22 0.04 25 / 0.60) 100%)",
        }}
      />
      {/* Diagonal stripe texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-20 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6 px-4 py-1">
            {badge}
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-5"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
        >
          {tagline}
        </motion.p>
      </div>

      {/* Bottom fade to background */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(var(--background)))",
        }}
      />
    </section>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────

interface ProductCardProps {
  product: Product;
  index: number;
  cardHint: string;
}

function ProductCard({ product, index, cardHint }: ProductCardProps) {
  const router = useRouter();

  return (
    <motion.div
      data-ocid={`home.product.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
      className="group flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.18)] cursor-pointer"
      onClick={() =>
        router.navigate({
          to: "/product/$id",
          params: { id: product.id.toString() },
        })
      }
    >
      {/* Carousel */}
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
      />

      {/* Info */}
      <div className="flex flex-col p-4 gap-1.5">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-foreground leading-tight">
          {product.name}
        </h3>
        <p className="text-primary font-bold text-base">
          CA${product.price.toFixed(2)}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{cardHint}</p>
      </div>
    </motion.div>
  );
}

function ProductsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div
          key={n}
          className="flex flex-col bg-card border border-border rounded-xl overflow-hidden"
        >
          <Skeleton className="w-full aspect-[4/5]" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { data: site } = useSiteContent();
  const { data: products, isLoading: productsLoading } = useProducts();

  const heroBadge = site?.heroBadge ?? "Premium Quality";
  const heroTitle = site?.heroTitle ?? "FORGED IN STYLE. WORN FOR STRENGTH.";
  const heroTagline =
    site?.heroTagline ??
    "Premium quality T-shirts built to last. Limited drops, maximum character.";
  const gridSectionLabel = site?.gridSectionLabel ?? "Best Sellers";
  const gridHeading = site?.gridHeading ?? "Best Sellers";
  const gridCardHint = site?.gridCardHint ?? "Tap to view details →";
  const ctaLabel = site?.ctaLabel ?? "Questions?";
  const ctaHeading = site?.ctaHeading ?? "Need help choosing the right fit?";
  const ctaCopy =
    site?.ctaCopy ??
    "Browse our frequently asked questions for sizing, shipping, and care instructions.";
  const ctaButton = site?.ctaButton ?? "View FAQ";

  return (
    <div data-ocid="home.page">
      <Hero badge={heroBadge} title={heroTitle} tagline={heroTagline} />

      {/* Products Section */}
      <section
        id="products"
        data-ocid="home.products_section"
        className="bg-background py-16"
      >
        <div className="container mx-auto px-4">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex items-end gap-4 mb-10"
          >
            <div>
              <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] mb-1">
                {gridSectionLabel}
              </p>
              <h2 className="font-display font-bold text-3xl text-foreground tracking-tight leading-none">
                {gridHeading}
              </h2>
            </div>
            <div
              className="flex-1 mb-[3px]"
              style={{
                height: "1px",
                background:
                  "linear-gradient(to right, oklch(var(--border)), transparent)",
              }}
            />
          </motion.div>

          {/* Products grid */}
          {productsLoading ? (
            <ProductsSkeleton />
          ) : !products?.length ? (
            <div
              data-ocid="home.products_empty_state"
              className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
                <Package className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                No products yet
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                Products will appear here once they've been added in the admin
                panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((product, i) => (
                <ProductCard
                  key={product.id.toString()}
                  product={product}
                  index={i}
                  cardHint={gridCardHint}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Shop Collections Banner */}
      <section
        data-ocid="home.collections_section"
        className="py-14 border-t border-border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.16 0.02 280) 0%, oklch(0.20 0.04 25 / 0.4) 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-8 rounded-2xl border border-primary/20 px-8 py-10"
            style={{ background: "oklch(0.14 0.015 280 / 0.7)" }}
          >
            {/* Left: collection tiles preview */}
            <div className="flex gap-3 shrink-0">
              {["T", "H", "W", "M"].map((letter, i) => (
                <div
                  key={letter}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center font-display font-black text-xl text-white/30 border border-border/50"
                  style={{
                    background: `oklch(${0.16 + i * 0.02} ${0.03 + i * 0.01} ${25 + i * 5})`,
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>

            {/* Right: text + CTA */}
            <div className="text-center md:text-left flex-1">
              <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2">
                Browse by Style
              </p>
              <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight mb-2">
                Shop Our Collections
              </h3>
              <p className="text-white/50 text-sm mb-6 max-w-sm">
                Explore Tees, Hoodies, Hats, and more — curated categories to
                help you find exactly what you're looking for.
              </p>
              <Link
                to="/collections"
                data-ocid="home.shop_collections_cta"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold uppercase tracking-wider text-xs px-8 py-3 rounded-md hover:bg-primary/90 transition-smooth"
              >
                View All Collections
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bottom CTA band */}
      <section
        data-ocid="home.cta_section"
        className="py-14 border-t border-border"
        style={{ background: "oklch(0.18 0.02 280)" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 text-center"
        >
          <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2">
            {ctaLabel}
          </p>
          <h3 className="font-display font-bold text-2xl text-white mb-3">
            {ctaHeading}
          </h3>
          <p className="text-white/50 text-sm mb-6 max-w-sm mx-auto">
            {ctaCopy}
          </p>
          <Link
            to="/faq"
            data-ocid="home.faq_cta"
            className="inline-block border border-white/20 text-white hover:bg-white/10 bg-transparent font-semibold uppercase tracking-widest text-xs px-8 py-3 rounded-md transition-smooth"
          >
            {ctaButton}
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

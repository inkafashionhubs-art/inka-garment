import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCollection } from "@/hooks/useCollections";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Layers } from "lucide-react";
import { motion } from "motion/react";

// Fallback sample data matching the sample collections in Collections.tsx
const SAMPLE_FALLBACK: Record<string, { name: string; description: string }> = {
  "1": {
    name: "Tees",
    description:
      "Classic and premium T-shirts for every occasion. Our signature heavyweight cotton, bold graphics, and clean silhouettes that stand the test of time. From minimalist designs to loud statement pieces — there's a tee for every mood.",
  },
  "2": {
    name: "Hoodies",
    description:
      "Heavyweight fleece hoodies built for warmth and style. Relaxed fit with embroidered details and reinforced construction for years of wear. The perfect layer for any season.",
  },
  "3": {
    name: "Hats",
    description:
      "Structured caps and beanies to complete the look. Embroidered logos, premium materials, and a fit that feels custom. The finishing touch to any outfit.",
  },
  "4": {
    name: "Men",
    description:
      "Curated fits for the modern man. Rugged, bold, and built to last. Every piece in this collection is designed with durability and style in mind — from the streets to wherever life takes you.",
  },
  "5": {
    name: "Women",
    description:
      "Clean cuts and premium fabric in every style. Designed for comfort and character, this collection celebrates effortless style in every silhouette.",
  },
};

function CollectionDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Skeleton className="h-8 w-32 mb-8" />
      <Skeleton className="w-full aspect-[16/7] rounded-xl mb-8" />
      <Skeleton className="h-10 w-2/3 mb-4" />
      <Skeleton className="h-5 w-full mb-2" />
      <Skeleton className="h-5 w-3/4" />
    </div>
  );
}

export default function CollectionDetailPage() {
  const { id } = useParams({ from: "/collections/$id" });
  const { data: collection, isLoading } = useCollection(BigInt(id));

  // Use backend data if available, else sample fallback
  const fallback = SAMPLE_FALLBACK[id];
  const displayName = collection?.name ?? fallback?.name ?? "Collection";
  const displayDesc =
    collection?.description ??
    fallback?.description ??
    "Explore this collection.";
  const imageUrl = collection?.image?.getDirectURL() ?? null;

  if (isLoading) {
    return (
      <div data-ocid="collection-detail.loading_state">
        <CollectionDetailSkeleton />
      </div>
    );
  }

  return (
    <div data-ocid="collection-detail.page">
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8"
        >
          <Button
            asChild
            variant="ghost"
            data-ocid="collection-detail.back_button"
            className="text-muted-foreground hover:text-foreground -ml-2"
          >
            <Link to="/collections">
              <ArrowLeft className="w-4 h-4 mr-2" />
              All Collections
            </Link>
          </Button>
        </motion.div>

        {/* Cover image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-xl overflow-hidden mb-8 border border-border"
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={displayName}
              className="w-full aspect-[16/7] object-cover"
            />
          ) : (
            <div
              className="w-full aspect-[16/7] flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.16 0.04 25) 0%, oklch(0.20 0.02 280) 100%)",
              }}
            >
              <div className="text-center">
                <Layers className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <span className="font-display font-black text-6xl text-white/10 uppercase tracking-widest select-none">
                  {displayName.slice(0, 1)}
                </span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Collection info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="text-xs text-primary font-bold uppercase tracking-[0.2em] mb-2">
            Collection
          </p>
          <h1 className="font-display font-black text-4xl md:text-5xl text-foreground tracking-tight mb-4">
            {displayName}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
            {displayDesc}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-8 pt-8 border-t border-border flex flex-wrap gap-3"
        >
          <Button
            asChild
            data-ocid="collection-detail.shop_all_button"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-wider"
          >
            <Link to="/">Shop All Products</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            data-ocid="collection-detail.browse_collections_button"
            className="border-border text-foreground hover:bg-muted/40"
          >
            <Link to="/collections">Browse Other Collections</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";
import { useCollections } from "@/hooks/useCollections";
import {
  getCollectionImage,
  isExternalPlaceholderUrl,
} from "@/lib/productImages";
import type { Collection } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Grid3X3 } from "lucide-react";
import { motion } from "motion/react";

const COLLECTION_GRADIENTS = [
  "linear-gradient(135deg, oklch(0.18 0.04 25) 0%, oklch(0.22 0.02 280) 100%)",
  "linear-gradient(135deg, oklch(0.20 0.02 280) 0%, oklch(0.25 0.03 30) 100%)",
  "linear-gradient(135deg, oklch(0.16 0.03 30) 0%, oklch(0.20 0.01 280) 100%)",
  "linear-gradient(135deg, oklch(0.22 0.01 280) 0%, oklch(0.18 0.04 25) 100%)",
  "linear-gradient(135deg, oklch(0.18 0.02 280) 0%, oklch(0.24 0.03 30) 100%)",
];

interface CollectionCardProps {
  collection: Collection;
  index: number;
}

function CollectionCard({ collection, index }: CollectionCardProps) {
  const rawUrl = collection.image?.getDirectURL?.();
  // Use themed SVG if no image set or if it's an external placeholder URL
  const imgUrl =
    rawUrl && !isExternalPlaceholderUrl(rawUrl)
      ? rawUrl
      : getCollectionImage(collection.name);

  return (
    <motion.div
      data-ocid={`collections.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
    >
      <Link
        to="/collections/$id"
        params={{ id: collection.id.toString() }}
        data-ocid={`collections.link.${index + 1}`}
        className="group block rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        {/* Cover */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {imgUrl ? (
            <img
              src={imgUrl}
              alt={collection.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{
                background:
                  COLLECTION_GRADIENTS[index % COLLECTION_GRADIENTS.length],
              }}
            >
              <span className="font-display font-black text-4xl md:text-5xl text-white/20 uppercase tracking-widest select-none">
                {collection.name.slice(0, 1)}
              </span>
            </div>
          )}
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
        </div>

        {/* Info */}
        <div
          className="px-5 py-4 flex items-center justify-between gap-3"
          style={{ background: "oklch(0.16 0.01 280)" }}
        >
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base uppercase tracking-wide text-white group-hover:text-primary transition-colors duration-200 truncate">
              {collection.name}
            </h3>
            <p className="text-xs text-white/50 mt-0.5 line-clamp-1">
              {collection.description}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 shrink-0" />
        </div>
      </Link>
    </motion.div>
  );
}

function CollectionsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          className="rounded-xl overflow-hidden border border-border bg-card"
        >
          <Skeleton className="w-full aspect-[16/9]" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CollectionsPage() {
  const { data: collections, isLoading } = useCollections();

  return (
    <div data-ocid="collections.page">
      {/* Page header */}
      <section
        data-ocid="collections.hero_section"
        className="relative py-16 md:py-20 border-b border-border overflow-hidden"
        style={{ background: "oklch(0.14 0.015 280)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs text-primary font-bold uppercase tracking-[0.25em] mb-3"
          >
            Browse by Category
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-black text-4xl md:text-5xl text-white tracking-tight"
          >
            Shop Collections
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/50 mt-3 text-sm md:text-base max-w-md mx-auto"
          >
            Find your style across our curated categories.
          </motion.p>
        </div>
      </section>

      {/* Collections grid */}
      <section
        data-ocid="collections.grid_section"
        className="bg-background py-14"
      >
        <div className="container mx-auto px-4">
          {isLoading ? (
            <CollectionsSkeleton />
          ) : !collections?.length ? (
            <div
              data-ocid="collections.empty_state"
              className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-xl"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-5">
                <Grid3X3 className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                No collections yet
              </h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                Collections will appear here once they have been added in the
                admin panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.map((c, i) => (
                <CollectionCard
                  key={c.id.toString()}
                  collection={c}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";

interface ProductCarouselProps {
  images: string[];
  title: string;
  /** When true, uses a taller aspect ratio suited for detail pages */
  large?: boolean;
}

export function ProductCarousel({
  images,
  title,
  large = false,
}: ProductCarouselProps) {
  const [current, setCurrent] = useState(0);
  const startX = useRef<number | null>(null);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    const diff = startX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    startX.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (startX.current === null) return;
    const diff = startX.current - e.clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    startX.current = null;
  };

  return (
    <div
      className={`relative overflow-hidden bg-muted select-none ${large ? "aspect-[4/5] rounded-2xl" : "aspect-square"}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-300 ease-in-out"
        style={{
          transform: `translateX(-${current * 100}%)`,
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((src, i) => {
          const key = `slide-${title}-${i}`;
          return (
            <div
              key={key}
              className="h-full flex-shrink-0"
              style={{ width: `${100 / images.length}%` }}
            >
              {src ? (
                <img
                  src={src}
                  alt={`${title} — color ${i + 1}`}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="w-14 h-14 text-muted-foreground/30" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Prev / Next arrows */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-secondary/80 text-secondary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 hover:!opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-secondary/80 text-secondary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 hover:!opacity-100 transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-10">
          {images.map((_, i) => {
            const dotKey = `dot-${title}-${i}`;
            return (
              <button
                key={dotKey}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none ${
                  i === current ? "bg-primary w-3" : "bg-white/60 w-1.5"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

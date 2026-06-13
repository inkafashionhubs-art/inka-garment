// ─── Self-contained Product & Collection Images ───────────────────────────────
//
// All images are generated mockups stored locally at /assets/generated/.
// They never depend on external URLs, so they survive every draft restart.
//
// Usage:
//   import { isExternalPlaceholderUrl, getPlaceholderImage } from '@/lib/productImages';
//   const src = isExternalPlaceholderUrl(rawUrl) ? getPlaceholderImage(name) : rawUrl;

// ─── 1. PHANTOM TEE — Black tee + skull on chest, dark studio mockup ─────────
export const PHANTOM_TEE_IMAGE =
  "/assets/generated/phantom-tee-mockup.dim_400x500.jpg";

// ─── 2. STRIKE TEE — White tee + red lightning bolt, dark studio mockup ───────
export const STRIKE_TEE_IMAGE =
  "/assets/generated/strike-tee-mockup.dim_400x500.jpg";

// ─── 3. BLAZE TEE — Deep red tee + flame graphic, dark studio mockup ──────────
export const BLAZE_TEE_IMAGE =
  "/assets/generated/blaze-tee-mockup.dim_400x500.jpg";

// ─── 4. STEALTH TEE — Charcoal tee + crosshair graphic, dark studio mockup ────
export const STEALTH_TEE_IMAGE =
  "/assets/generated/stealth-tee-mockup.dim_400x500.jpg";

// ─── 5. RAGE TEE — Black tee + red shard burst, dark studio mockup ────────────
export const RAGE_TEE_IMAGE =
  "/assets/generated/rage-tee-mockup.dim_400x500.jpg";

// ─── 6. CARBON TEE — Charcoal tee + hex pattern, dark studio mockup ──────────
export const CARBON_TEE_IMAGE =
  "/assets/generated/carbon-tee-mockup.dim_400x500.jpg";

// ─── Collection Images ────────────────────────────────────────────────────────
// Generated photo-realistic mockups stored locally — never revert on restart.

export const COLLECTION_IMAGES: Record<string, string> = {
  Tees: "/assets/generated/collection-tees.dim_800x450.jpg",
  Hoodies: "/assets/generated/collection-hoodies.dim_800x450.jpg",
  Hats: "/assets/generated/collection-hats.dim_800x450.jpg",
  Men: "/assets/generated/collection-men.dim_800x450.jpg",
  Women: "/assets/generated/collection-women.dim_800x450.jpg",
};

// ─── Utility Functions ────────────────────────────────────────────────────────

const PLACEHOLDER_HOSTS = [
  "images.unsplash.com",
  "picsum.photos",
  "source.unsplash.com",
];

export function isExternalPlaceholderUrl(url: string): boolean {
  if (!url) return true;
  // Backend-seeded SVG data URIs are generic graphics — always replace with
  // the proper frontend T-shirt images.
  if (url.startsWith("data:image/svg+xml")) return true;
  try {
    const host = new URL(url).hostname;
    return PLACEHOLDER_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  "phantom tee": PHANTOM_TEE_IMAGE,
  "strike tee": STRIKE_TEE_IMAGE,
  "blaze tee": BLAZE_TEE_IMAGE,
  "stealth tee": STEALTH_TEE_IMAGE,
  "rage tee": RAGE_TEE_IMAGE,
  "carbon tee": CARBON_TEE_IMAGE,
};

export function getPlaceholderImage(productName: string): string {
  const key = productName.toLowerCase().trim();
  return PRODUCT_IMAGE_MAP[key] ?? PHANTOM_TEE_IMAGE;
}

export function getCollectionImage(collectionName: string): string | null {
  return COLLECTION_IMAGES[collectionName] ?? null;
}

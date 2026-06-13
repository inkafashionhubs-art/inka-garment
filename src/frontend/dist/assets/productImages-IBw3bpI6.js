const PHANTOM_TEE_IMAGE = "/assets/generated/phantom-tee-mockup.dim_400x500.jpg";
const STRIKE_TEE_IMAGE = "/assets/generated/strike-tee-mockup.dim_400x500.jpg";
const BLAZE_TEE_IMAGE = "/assets/generated/blaze-tee-mockup.dim_400x500.jpg";
const STEALTH_TEE_IMAGE = "/assets/generated/stealth-tee-mockup.dim_400x500.jpg";
const RAGE_TEE_IMAGE = "/assets/generated/rage-tee-mockup.dim_400x500.jpg";
const CARBON_TEE_IMAGE = "/assets/generated/carbon-tee-mockup.dim_400x500.jpg";
const COLLECTION_IMAGES = {
  Tees: "/assets/generated/collection-tees.dim_800x450.jpg",
  Hoodies: "/assets/generated/collection-hoodies.dim_800x450.jpg",
  Hats: "/assets/generated/collection-hats.dim_800x450.jpg",
  Men: "/assets/generated/collection-men.dim_800x450.jpg",
  Women: "/assets/generated/collection-women.dim_800x450.jpg"
};
const PLACEHOLDER_HOSTS = [
  "images.unsplash.com",
  "picsum.photos",
  "source.unsplash.com"
];
function isExternalPlaceholderUrl(url) {
  if (!url) return true;
  if (url.startsWith("data:image/svg+xml")) return true;
  try {
    const host = new URL(url).hostname;
    return PLACEHOLDER_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}
const PRODUCT_IMAGE_MAP = {
  "phantom tee": PHANTOM_TEE_IMAGE,
  "strike tee": STRIKE_TEE_IMAGE,
  "blaze tee": BLAZE_TEE_IMAGE,
  "stealth tee": STEALTH_TEE_IMAGE,
  "rage tee": RAGE_TEE_IMAGE,
  "carbon tee": CARBON_TEE_IMAGE
};
function getPlaceholderImage(productName) {
  const key = productName.toLowerCase().trim();
  return PRODUCT_IMAGE_MAP[key] ?? PHANTOM_TEE_IMAGE;
}
function getCollectionImage(collectionName) {
  return COLLECTION_IMAGES[collectionName] ?? null;
}
export {
  getCollectionImage as a,
  getPlaceholderImage as g,
  isExternalPlaceholderUrl as i
};

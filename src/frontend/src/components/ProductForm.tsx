import type { ProductInput } from "@/backend";
import { ExternalBlob } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCollections } from "@/hooks/useCollections";
import type { CollectionId } from "@/types";
import { ImagePlus, Loader2, Plus, Save, X } from "lucide-react";
import { useRef, useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "2XL"] as const;
const DEFAULT_COLORS = ["white", "black", "red"] as const;

// ─── Component ────────────────────────────────────────────────────────────────

interface ProductFormProps {
  initial?: {
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
    collectionId?: CollectionId;
    enabledSizes?: string[];
    enabledColors?: string[];
  };
  onSave: (input: ProductInput) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
  label: string;
}

export default function ProductForm({
  initial,
  onSave,
  onCancel,
  isPending,
  label,
}: ProductFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [collectionId, setCollectionId] = useState<CollectionId | undefined>(
    initial?.collectionId,
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    initial?.imageUrl ?? null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  // Sizes: track which ones are enabled
  const [enabledSizes, setEnabledSizes] = useState<Set<string>>(
    new Set(initial?.enabledSizes ?? []),
  );

  // Colors: default + custom additions
  const [enabledColors, setEnabledColors] = useState<Set<string>>(
    new Set(initial?.enabledColors ?? []),
  );
  const [customColors, setCustomColors] = useState<string[]>(() => {
    const extras = (initial?.enabledColors ?? []).filter(
      (c) => !(DEFAULT_COLORS as readonly string[]).includes(c),
    );
    return extras;
  });
  const [newColorInput, setNewColorInput] = useState("");

  const { data: collections } = useCollections();

  // ─── Handlers ───────────────────────────────────────────────────────────────

  const toggleSize = (size: string) => {
    setEnabledSizes((prev) => {
      const next = new Set(prev);
      if (next.has(size)) next.delete(size);
      else next.add(size);
      return next;
    });
  };

  const toggleColor = (color: string) => {
    setEnabledColors((prev) => {
      const next = new Set(prev);
      if (next.has(color)) next.delete(color);
      else next.add(color);
      return next;
    });
  };

  const addCustomColor = () => {
    // Strip internal spaces so "forest green" → "forestgreen" (valid CSS)
    const trimmed = newColorInput.trim().toLowerCase().replace(/\s+/g, "");
    if (!trimmed) return;
    if (!customColors.includes(trimmed)) {
      setCustomColors((prev) => [...prev, trimmed]);
    }
    setEnabledColors((prev) => {
      const next = new Set(prev);
      next.add(trimmed);
      return next;
    });
    setNewColorInput("");
  };

  const removeCustomColor = (color: string) => {
    setCustomColors((prev) => prev.filter((c) => c !== color));
    setEnabledColors((prev) => {
      const next = new Set(prev);
      next.delete(color);
      return next;
    });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Product name is required";
    if (
      !price ||
      Number.isNaN(Number.parseFloat(price)) ||
      Number.parseFloat(price) <= 0
    )
      e.price = "Valid price is required";
    if (!imageFile && !imagePreview) e.image = "Product image is required";
    return e;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    setErrors((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.values(e).some(Boolean)) {
      setErrors(e);
      return;
    }
    let blob: ExternalBlob;
    if (imageFile) {
      const bytes = new Uint8Array(await imageFile.arrayBuffer());
      blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
    } else if (imagePreview) {
      blob = ExternalBlob.fromURL(imagePreview);
    } else {
      return;
    }

    // Preserve ordering: ALL_SIZES order for sizes, default colors first then custom
    const orderedSizes = ALL_SIZES.filter((s) => enabledSizes.has(s));
    const allColorOptions = [
      ...(DEFAULT_COLORS as readonly string[]),
      ...customColors,
    ];
    const orderedColors = allColorOptions.filter((c) => enabledColors.has(c));

    await onSave({
      name: name.trim(),
      description: description.trim(),
      price: Number.parseFloat(price),
      image: blob,
      collectionId: collectionId,
      enabledSizes: orderedSizes,
      enabledColors: orderedColors,
    });
  };

  // All color options to display in admin (defaults + custom)
  const allColorOptions = [
    ...(DEFAULT_COLORS as readonly string[]),
    ...customColors,
  ];

  return (
    <div
      data-ocid="admin.product_form"
      className="border border-primary/30 rounded-xl p-6 bg-card mb-4"
    >
      <h3 className="font-display font-semibold text-foreground mb-5">
        {label}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        {/* Product Name */}
        <div className="space-y-2">
          <Label htmlFor="prod-name">Product Name *</Label>
          <Input
            id="prod-name"
            data-ocid="admin.product_name_input"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="Iron Graphic Tee"
          />
          {errors.name && (
            <p
              data-ocid="admin.product_name_field_error"
              className="text-xs text-destructive"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Price */}
        <div className="space-y-2">
          <Label htmlFor="prod-price">Price (CAD) *</Label>
          <Input
            id="prod-price"
            data-ocid="admin.product_price_input"
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => {
              setPrice(e.target.value);
              setErrors((prev) => ({ ...prev, price: "" }));
            }}
            placeholder="38.00"
          />
          {errors.price && (
            <p
              data-ocid="admin.product_price_field_error"
              className="text-xs text-destructive"
            >
              {errors.price}
            </p>
          )}
        </div>

        {/* Collection */}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="prod-collection">Collection</Label>
          <select
            id="prod-collection"
            data-ocid="admin.product_collection_select"
            value={collectionId !== undefined ? collectionId.toString() : ""}
            onChange={(e) => {
              const val = e.target.value;
              setCollectionId(val ? BigInt(val) : undefined);
            }}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">No section</option>
            {(collections ?? []).map((c) => (
              <option key={c.id.toString()} value={c.id.toString()}>
                {c.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">
            Assign this product to a collection (optional)
          </p>
        </div>

        {/* Description */}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="prod-desc">Description</Label>
          <Textarea
            id="prod-desc"
            data-ocid="admin.product_description_input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Premium heavyweight cotton tee with bold graphic print..."
          />
        </div>

        {/* Sizes */}
        <div className="space-y-3 sm:col-span-2">
          <div>
            <Label className="text-sm font-semibold">Available Sizes</Label>
            <p className="text-xs text-muted-foreground mt-0.5">
              Toggle which sizes customers can select on the product page
            </p>
          </div>
          <div className="flex flex-wrap gap-2" data-ocid="admin.sizes_section">
            {ALL_SIZES.map((size) => {
              const enabled = enabledSizes.has(size);
              return (
                <button
                  key={size}
                  type="button"
                  data-ocid={`admin.size_toggle.${size.toLowerCase()}`}
                  onClick={() => toggleSize(size)}
                  aria-pressed={enabled}
                  className={[
                    "w-12 h-12 rounded-md text-xs font-bold uppercase tracking-wide transition-all duration-150 border-2",
                    enabled
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground opacity-50",
                  ].join(" ")}
                  style={
                    enabled
                      ? {
                          boxShadow:
                            "0 0 0 2px oklch(0.5 0.22 25 / 0.2), 0 0 6px oklch(0.5 0.22 25 / 0.25)",
                        }
                      : undefined
                  }
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-3 sm:col-span-2">
          <div>
            <Label className="text-sm font-semibold">Available Colors</Label>
            <p className="text-xs text-muted-foreground mt-0.5">
              Toggle which colors appear on the product page. Add custom colors
              below.
            </p>
          </div>

          {/* Color swatches */}
          <div
            className="flex flex-wrap gap-3"
            data-ocid="admin.colors_section"
          >
            {allColorOptions.map((color) => {
              const enabled = enabledColors.has(color);
              const isCustom = customColors.includes(color);
              return (
                <div key={color} className="flex flex-col items-center gap-1.5">
                  <div className="relative">
                    <button
                      type="button"
                      data-ocid={`admin.color_toggle.${color.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => toggleColor(color)}
                      aria-pressed={enabled}
                      aria-label={`Toggle ${color}`}
                      title={color}
                      className="w-10 h-10 rounded-md transition-all duration-150"
                      style={{
                        backgroundColor: color,
                        border: enabled
                          ? "2px solid oklch(0.5 0.22 25)"
                          : "2px solid oklch(0.7 0 0 / 0.3)",
                        opacity: enabled ? 1 : 0.35,
                        outline:
                          color.toLowerCase() === "white"
                            ? "1px solid oklch(0.75 0 0)"
                            : "none",
                        outlineOffset: "1px",
                      }}
                    />
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => removeCustomColor(color)}
                        aria-label={`Remove ${color}`}
                        data-ocid={`admin.remove_color.${color.toLowerCase().replace(/\s+/g, "-")}`}
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-destructive text-white flex items-center justify-center"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground capitalize truncate max-w-[40px] text-center">
                    {color}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Add custom color */}
          <div className="flex items-center gap-2 max-w-sm">
            <Input
              data-ocid="admin.custom_color_input"
              value={newColorInput}
              onChange={(e) => setNewColorInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomColor();
                }
              }}
              placeholder="e.g. #3b82f6 or navy"
              className="text-sm h-8"
            />
            <Button
              type="button"
              data-ocid="admin.add_color_button"
              size="sm"
              onClick={addCustomColor}
              disabled={!newColorInput.trim()}
              className="h-8 shrink-0 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add
            </Button>
          </div>
          <p className="text-xs text-muted-foreground -mt-1">
            Use hex codes (e.g. #3b82f6) or single-word CSS color names (e.g.
            navy, crimson). Multi-word names are joined automatically
            (forestgreen).
          </p>
        </div>

        {/* Image Upload */}
        <div className="space-y-2 sm:col-span-2">
          <Label>Product Image *</Label>
          <div className="flex items-start gap-4">
            {imagePreview && (
              <div className="relative shrink-0">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-lg border border-border"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    setImageFile(null);
                  }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center"
                  aria-label="Remove image"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
            <button
              type="button"
              data-ocid="admin.product_image_upload_button"
              onClick={() => fileRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border hover:border-primary/50 rounded-lg p-6 text-muted-foreground hover:text-foreground transition-smooth cursor-pointer bg-background"
            >
              <ImagePlus className="w-6 h-6" />
              <span className="text-sm font-medium">
                {imageFile ? imageFile.name : "Click to upload"}
              </span>
              <span className="text-xs">JPG, PNG, WEBP</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="w-full bg-muted rounded-full h-1.5 mt-2">
              <div
                className="bg-primary h-1.5 rounded-full transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
          {errors.image && (
            <p
              data-ocid="admin.product_image_field_error"
              className="text-xs text-destructive"
            >
              {errors.image}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          data-ocid="admin.save_product_button"
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isPending ? "Saving..." : "Save Product"}
        </Button>
        <Button
          data-ocid="admin.cancel_product_button"
          variant="outline"
          onClick={onCancel}
          disabled={isPending}
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
      </div>
    </div>
  );
}

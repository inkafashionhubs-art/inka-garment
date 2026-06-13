import { ExternalBlob } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CollectionInput } from "@/types";
import { ImagePlus, Loader2, Save, X } from "lucide-react";
import { useRef, useState } from "react";

interface CollectionFormProps {
  initial?: {
    name: string;
    description: string;
    imageUrl?: string;
  };
  onSave: (input: CollectionInput) => Promise<void>;
  onCancel: () => void;
  isPending: boolean;
  label: string;
}

export default function CollectionForm({
  initial,
  onSave,
  onCancel,
  isPending,
  label,
}: CollectionFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    initial?.imageUrl ?? null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Collection name is required";
    if (!imageFile && !imagePreview) e.image = "Collection image is required";
    return e;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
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
    await onSave({
      name: name.trim(),
      description: description.trim(),
      image: blob,
    });
  };

  return (
    <div
      data-ocid="admin.collection_form"
      className="border border-primary/30 rounded-xl p-6 bg-card mb-4"
    >
      <h3 className="font-display font-semibold text-foreground mb-5">
        {label}
      </h3>
      <div className="grid grid-cols-1 gap-4 mb-5">
        {/* Collection Name */}
        <div className="space-y-2">
          <Label htmlFor="col-name">Collection Name *</Label>
          <Input
            id="col-name"
            data-ocid="admin.collection_name_input"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="e.g. Tees, Hoodies, Men, Women"
          />
          {errors.name && (
            <p
              data-ocid="admin.collection_name_field_error"
              className="text-xs text-destructive"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="col-desc">Description</Label>
          <Textarea
            id="col-desc"
            data-ocid="admin.collection_description_input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Brief description of this collection..."
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-2">
          <Label>Cover Image *</Label>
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
              data-ocid="admin.collection_image_upload_button"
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
              data-ocid="admin.collection_image_field_error"
              className="text-xs text-destructive"
            >
              {errors.image}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button
          data-ocid="admin.save_collection_button"
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          {isPending ? "Saving..." : "Save Collection"}
        </Button>
        <Button
          data-ocid="admin.cancel_collection_button"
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

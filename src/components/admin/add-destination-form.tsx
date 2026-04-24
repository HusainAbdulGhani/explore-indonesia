"use client";

import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageUp, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { islandLabels } from "@/components/admin/constants";

const formSchema = z.object({
  title: z.string().min(2, "Title minimal 2 karakter"),
  price: z.number().int().positive("Price harus angka positif"),
  description: z.string().min(20, "Description minimal 20 karakter"),
  island: z.enum(["SUMATRA", "JAVA", "KALIMANTAN", "SULAWESI", "BALI_NUSA_TENGGARA", "MALUKU", "PAPUA"]),
  categories: z.array(z.enum(["BEACH", "MOUNTAIN", "CULTURE"])).min(1, "Pilih minimal 1 category"),
  status: z.enum(["PUBLISHED", "DRAFT"]),
  imageUrls: z.array(z.string().url("Image URL tidak valid")).min(1, "Minimal 1 image"),
  mapEmbedUrl: z.union([
    z.literal(""),
    z.string().url("Link map tidak valid").includes("google.com/maps/embed", "Gunakan link Google Maps Embed"),
  ]),
});

export type AddDestinationValues = z.infer<typeof formSchema>;

type AddDestinationFormProps = {
  onSubmit: (values: AddDestinationValues) => Promise<void>;
  submitting: boolean;
  title?: string;
  description?: string;
  submitLabel?: string;
  initialValues?: AddDestinationValues;
  resetOnSubmit?: boolean;
};

const defaultValues: AddDestinationValues = {
  title: "",
  price: 10000,
  description: "",
  island: "BALI_NUSA_TENGGARA",
  categories: ["CULTURE"],
  status: "DRAFT",
  imageUrls: [],
  mapEmbedUrl: "",
};

export function AddDestinationForm({
  onSubmit,
  submitting,
  title = "Add Destination",
  description = "Separate main details, content, and media for cleaner workflow.",
  submitLabel = "Add Destination",
  initialValues,
  resetOnSubmit = true,
}: AddDestinationFormProps) {
  const [imageInput, setImageInput] = useState("");

  const form = useForm<AddDestinationValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialValues ?? defaultValues,
  });

  const imageUrls = form.watch("imageUrls");

  const previews = useMemo(() => imageUrls.slice(0, 3), [imageUrls]);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h2 className="font-semibold text-xl tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>

      <form
        className="mt-4 space-y-6"
        onSubmit={form.handleSubmit(async (values) => {
          await onSubmit(values);
          if (resetOnSubmit) {
            form.reset(defaultValues);
          }
        })}
      >
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Main Data</h3>
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" {...form.register("title")} />
            <FieldError error={form.formState.errors.title?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price (IDR)</Label>
            <Input id="price" type="number" min={1000} {...form.register("price", { valueAsNumber: true })} />
            <FieldError error={form.formState.errors.price?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...form.register("status")}
            >
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Content Data</h3>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              className="min-h-24 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...form.register("description")}
            />
            <FieldError error={form.formState.errors.description?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="island">Island</Label>
            <select
              id="island"
              className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              {...form.register("island")}
            >
              {Object.entries(islandLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Categories</Label>
            <Controller
              control={form.control}
              name="categories"
              render={({ field }) => (
                <div className="flex flex-wrap gap-3 text-sm">
                  {(["BEACH", "MOUNTAIN", "CULTURE"] as const).map((category) => {
                    const active = field.value.includes(category);
                    return (
                      <label key={category} className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={(event) => {
                            if (event.target.checked) {
                              field.onChange([...new Set([...field.value, category])]);
                            } else {
                              field.onChange(field.value.filter((item) => item !== category));
                            }
                          }}
                        />
                        {category[0] + category.slice(1).toLowerCase()}
                      </label>
                    );
                  })}
                </div>
              )}
            />
            <FieldError error={form.formState.errors.categories?.message} />
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Image Upload</h3>
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
              <UploadCloud className="h-4 w-4" />
              Dropzone simulation (paste image URL or integrate Cloudinary/S3 uploader).
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                placeholder="https://example.com/image.jpg"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (!imageInput.trim()) return;
                  form.setValue("imageUrls", [...form.getValues("imageUrls"), imageInput.trim()], {
                    shouldValidate: true,
                  });
                  setImageInput("");
                }}
              >
                <ImageUp className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
            <FieldError error={form.formState.errors.imageUrls?.message} />
            {previews.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {imageUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-1 text-xs"
                  >
                    <span className="max-w-[180px] truncate">{url}</span>
                    <button
                      type="button"
                      aria-label={`remove-image-${idx}`}
                      onClick={() => {
                        const next = [...imageUrls];
                        next.splice(idx, 1);
                        form.setValue("imageUrls", next, { shouldValidate: true });
                      }}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Map Embed</h3>
          <div className="space-y-2">
            <Label htmlFor="mapEmbedUrl">Google Maps Embed URL</Label>
            <Input
              id="mapEmbedUrl"
              placeholder="https://www.google.com/maps/embed?pb=..."
              {...form.register("mapEmbedUrl")}
            />
            <p className="text-xs text-muted-foreground">
              Ambil dari Google Maps: Share - Embed a map - Copy src URL.
            </p>
            <FieldError error={form.formState.errors.mapEmbedUrl?.message} />
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </Button>
      </form>
    </section>
  );
}

function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return <p className="text-sm text-red-600">{error}</p>;
}

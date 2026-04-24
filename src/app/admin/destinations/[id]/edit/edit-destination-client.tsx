"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AddDestinationForm, type AddDestinationValues } from "@/components/admin/add-destination-form";

export function EditDestinationClient({
  destinationId,
  initialValues,
}: {
  destinationId: string;
  initialValues: AddDestinationValues;
}) {
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (values: AddDestinationValues) => {
      const res = await fetch(`/api/admin/destinations/${destinationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: values.title,
          description: values.description,
          island: values.island,
          price: values.price,
          imageUrls: values.imageUrls,
          categories: values.categories,
          mapEmbedUrl: values.mapEmbedUrl,
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Failed to update destination");
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success("Destination berhasil diupdate.");
      router.push("/admin");
      router.refresh();
    },
    onError: (error) => {
      toast.error((error as Error).message);
    },
  });

  return (
    <AddDestinationForm
      initialValues={initialValues}
      onSubmit={mutation.mutateAsync}
      submitting={mutation.isPending}
      title="Edit Destination"
      description="Update data utama, konten, dan gambar destinasi."
      submitLabel="Update Destination"
      resetOnSubmit={false}
    />
  );
}

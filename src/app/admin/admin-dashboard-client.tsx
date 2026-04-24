"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { AdminShell } from "@/components/admin/admin-shell";
import { AddDestinationForm, type AddDestinationValues } from "@/components/admin/add-destination-form";
import { DestinationTable } from "@/components/admin/destination-table";
import { GlobalLoader } from "@/components/admin/global-loader";
import { statTrendConfig } from "@/components/admin/constants";
import { StatCardTrend } from "@/components/admin/stat-card-trend";
import { type Destination } from "@/components/admin/types";

async function fetchDestinations(): Promise<Destination[]> {
  const res = await fetch("/api/destinations", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch destinations");
  const json = (await res.json()) as { destinations: Destination[] };
  return json.destinations;
}

export function AdminDashboardClient() {
  const qc = useQueryClient();
  const router = useRouter();
  const [hiddenRows, setHiddenRows] = useState<string[]>([]);
  const query = useQuery({ queryKey: ["destinations"], queryFn: fetchDestinations });

  const mutation = useMutation({
    mutationFn: async (values: AddDestinationValues) => {
      const payload = {
        title: values.title,
        description: values.description,
        island: values.island,
        price: values.price,
        imageUrls: values.imageUrls,
        categories: values.categories,
        status: values.status,
        mapEmbedUrl: values.mapEmbedUrl,
      };

      const res = await fetch("/api/admin/destinations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Failed to create destination");
      }
      return res.json();
    },
    onSuccess: async () => {
      toast.success("Destination berhasil ditambahkan.");
      await qc.invalidateQueries({ queryKey: ["destinations"] });
    },
    onError: (error) => {
      toast.error((error as Error).message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (destinationId: string) => {
      const res = await fetch(`/api/admin/destinations/${destinationId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Failed to delete destination");
      }
      return res.json();
    },
    onSuccess: async () => {
      toast.success("Destination berhasil dihapus.");
      await qc.invalidateQueries({ queryKey: ["destinations"] });
    },
    onError: (error) => {
      toast.error((error as Error).message);
    },
  });

  const rows = useMemo(() => (query.data ?? []).filter((item) => !hiddenRows.includes(item.id)), [query.data, hiddenRows]);
  const totalDestinations = rows.length;
  const destinationsWithPrice = rows.filter((r) => r.startingPrice && r.startingPrice > 0).length;
  const islandsCovered = new Set(rows.map((r) => r.island)).size;
  const stats = [String(totalDestinations), String(islandsCovered), String(destinationsWithPrice)];

  return (
    <AdminShell>
      <GlobalLoader show={query.isFetching || mutation.isPending || deleteMutation.isPending} label="Syncing dashboard data..." />
      <div className="space-y-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="text-sm text-muted-foreground">Admin panel</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Destination Management Dashboard</h1>
          <p className="mt-2 max-w-3xl text-muted-foreground">
            Review live destination records, monitor performance, and publish destination data reliably.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {statTrendConfig.map((item, idx) => (
            <StatCardTrend
              key={item.label}
              label={item.label}
              value={stats[idx]}
              helper="Live records in catalog"
              trend={item.trend}
              positive={item.positive}
              icon={item.icon}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
          <DestinationTable
            rows={rows}
            loading={query.isLoading}
            error={query.isError}
            onView={(destination) => {
              router.push(`/destinations/${destination.id}`);
            }}
            onEdit={(destination) => {
              router.push(`/admin/destinations/${destination.id}/edit`);
            }}
            onDelete={(destination) => {
              const confirmed = window.confirm(`Hapus destination "${destination.name}"?`);
              if (!confirmed) return;
              setHiddenRows((prev) => [...prev, destination.id]);
              deleteMutation.mutate(destination.id, {
                onError: () => {
                  setHiddenRows((prev) => prev.filter((id) => id !== destination.id));
                },
              });
            }}
          />
          <AddDestinationForm
            submitting={mutation.isPending}
            onSubmit={async (values) => {
              await mutation.mutateAsync(values);
            }}
          />
        </div>
      </div>
    </AdminShell>
  );
}


"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Eye, Pencil, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { islandLabels } from "@/components/admin/constants";
import { type Destination } from "@/components/admin/types";

const PAGE_SIZE = 6;

type DestinationTableProps = {
  rows: Destination[];
  loading: boolean;
  error: boolean;
  onView: (destination: Destination) => void;
  onEdit: (destination: Destination) => void;
  onDelete: (destination: Destination) => void;
};

export function DestinationTable({ rows, loading, error, onView, onEdit, onDelete }: DestinationTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const filteredRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return rows;

    return rows.filter((item) => {
      const categoryText = item.categories.map((c) => c.category.name).join(" ").toLowerCase();
      return (
        item.name.toLowerCase().includes(term) ||
        item.island.toLowerCase().includes(term) ||
        categoryText.includes(term)
      );
    });
  }, [rows, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredRows.slice(start, start + PAGE_SIZE);
  }, [filteredRows, currentPage]);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-semibold text-xl tracking-tight">Manage Destinations</h2>
          <p className="mt-1 text-sm text-muted-foreground">Search, review, and manage destination records.</p>
        </div>
        <label className="relative block w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            placeholder="Search name, island, category..."
          />
        </label>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-2 text-left font-medium">Image</th>
              <th className="py-2 text-left font-medium">Name</th>
              <th className="py-2 text-left font-medium">Status</th>
              <th className="py-2 text-left font-medium">Island</th>
              <th className="py-2 text-left font-medium">Price</th>
              <th className="py-2 text-left font-medium">Categories</th>
              <th className="py-2 text-left font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 6 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="border-b border-border/60">
                    <td className="py-3"><Skeleton className="h-10 w-14 rounded-md" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-36" /></td>
                    <td className="py-3"><Skeleton className="h-6 w-20 rounded-full" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="py-3"><Skeleton className="h-4 w-24" /></td>
                    <td className="py-3"><Skeleton className="h-6 w-24 rounded-full" /></td>
                    <td className="py-3"><Skeleton className="h-8 w-24" /></td>
                  </tr>
                ))
              : paginatedRows.map((destination) => {
                  const status = destination.status ?? (destination.startingPrice ? "PUBLISHED" : "DRAFT");
                  const firstImage = destination.imageUrls?.[0] ?? "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop";

                  return (
                    <tr key={destination.id} className="border-b border-border/60">
                      <td className="py-3">
                        <Image
                          src={firstImage}
                          alt={destination.name}
                          width={56}
                          height={40}
                          className="h-10 w-14 rounded-md object-cover"
                        />
                      </td>
                      <td className="py-3 font-medium">{destination.name}</td>
                      <td className="py-3">
                        <Badge
                          className={
                            status === "PUBLISHED"
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-slate-200 bg-slate-100 text-slate-600"
                          }
                          variant="outline"
                        >
                          {status === "PUBLISHED" ? "Published" : "Draft"}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">
                        {islandLabels[destination.island as keyof typeof islandLabels] ?? destination.island}
                      </td>
                      <td className="py-3 text-muted-foreground">
                        {destination.startingPrice ? `IDR ${destination.startingPrice.toLocaleString("id-ID")}` : "-"}
                      </td>
                      <td className="py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {destination.categories.map((cat) => (
                            <Badge key={cat.category.id} variant="outline">
                              {cat.category.name}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1">
                          <Button type="button" variant="ghost" size="icon" onClick={() => onView(destination)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button type="button" variant="ghost" size="icon" onClick={() => onEdit(destination)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-600"
                            onClick={() => onDelete(destination)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>

        {!loading && !error && filteredRows.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            No destination matched <span className="font-medium">&quot;{searchTerm}&quot;</span>.
          </p>
        ) : null}
        {error ? <p className="mt-4 text-sm text-red-600">Failed to load destinations. Please refresh.</p> : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="text-muted-foreground">
          {filteredRows.length === 0
            ? "Showing 0 of 0 destinations"
            : `Showing ${(currentPage - 1) * PAGE_SIZE + 1}-${Math.min(
                currentPage * PAGE_SIZE,
                filteredRows.length,
              )} of ${filteredRows.length} destinations`}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          >
            Previous
          </Button>
          <span className="text-muted-foreground">
            Page {currentPage} / {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}

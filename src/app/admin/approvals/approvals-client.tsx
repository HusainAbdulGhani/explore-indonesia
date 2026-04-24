"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

type PendingDestination = {
  id: string;
  title: string;
  island: string;
  created_at: string;
};

export function ApprovalsClient({ initialItems }: { initialItems: PendingDestination[] }) {
  const [items, setItems] = useState(initialItems);

  async function updateStatus(id: string, status: "approved" | "rejected") {
    const res = await fetch(`/api/admin/destinations/${id}/approval`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) {
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      toast.error(json.error ?? "Gagal mengubah status");
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.success(`Destination ${status === "approved" ? "approved" : "rejected"}`);
  }

  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">Tidak ada destinasi yang menunggu approval.</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-medium">{item.title}</div>
            <div className="text-sm text-muted-foreground">
              {item.island} • {new Date(item.created_at).toLocaleDateString("id-ID")}
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => void updateStatus(item.id, "rejected")}>
              Reject
            </Button>
            <Button type="button" onClick={() => void updateStatus(item.id, "approved")}>
              Approve
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

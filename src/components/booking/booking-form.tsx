"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const bookingSchema = z.object({
  bookingDate: z.string().min(1, "Tanggal wajib diisi"),
  guests: z.coerce.number().int().min(1, "Minimal 1 tamu"),
});

export function BookingForm({
  destinationId,
  priceFrom,
}: {
  destinationId: string;
  priceFrom: number | null;
}) {
  const [bookingDate, setBookingDate] = useState("");
  const [guests, setGuests] = useState("1");
  const [submitting, setSubmitting] = useState(false);

  async function submitBooking() {
    const parsed = bookingSchema.safeParse({ bookingDate, guests });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Input booking tidak valid");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationId,
          bookingDate: parsed.data.bookingDate,
          guests: parsed.data.guests,
        }),
      });

      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(json.error ?? "Booking gagal diproses");
      }

      toast.success("Booking berhasil dibuat");
      setBookingDate("");
      setGuests("1");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  }

  const estimate = priceFrom ? Number(guests || "1") * priceFrom : null;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h3 className="text-lg font-semibold tracking-tight">Booking Reservation</h3>
      <p className="mt-1 text-sm text-muted-foreground">Buat reservasi sederhana langsung dari halaman detail.</p>
      <div className="mt-4 space-y-3">
        <div className="space-y-2">
          <Label htmlFor="bookingDate">Tanggal</Label>
          <Input id="bookingDate" type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="guests">Jumlah Tamu</Label>
          <Input id="guests" type="number" min={1} value={guests} onChange={(e) => setGuests(e.target.value)} />
        </div>
        {estimate ? (
          <div className="rounded-xl bg-muted px-3 py-2 text-sm text-muted-foreground">
            Estimasi total: <span className="font-semibold text-foreground">IDR {estimate.toLocaleString("id-ID")}</span>
          </div>
        ) : null}
        <Button type="button" className="w-full" onClick={submitBooking} disabled={submitting}>
          {submitting ? "Memproses..." : "Book Sekarang"}
        </Button>
      </div>
    </section>
  );
}

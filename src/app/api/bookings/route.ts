import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const bookingSchema = z.object({
  destinationId: z.string().min(1),
  bookingDate: z.string().min(1),
  guests: z.number().int().min(1),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = (await req.json().catch(() => null)) as unknown;
  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Input booking tidak valid" }, { status: 400 });
  }

  const destination = await prisma.destination.findUnique({
    where: { id: parsed.data.destinationId },
    select: { id: true, startingPrice: true, name: true },
  });

  if (!destination) {
    return NextResponse.json({ error: "Destinasi tidak ditemukan" }, { status: 404 });
  }

  const totalPrice = (destination.startingPrice ?? 0) * parsed.data.guests;

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      user_id: session.user.id,
      destination_id: destination.id,
      booking_date: parsed.data.bookingDate,
      guests: parsed.data.guests,
      total_price: totalPrice,
      status: "pending",
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    bookingId: data.id,
    message: "Booking created",
  });
}

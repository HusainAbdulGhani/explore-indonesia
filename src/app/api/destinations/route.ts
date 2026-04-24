import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const destinations = await prisma.destination.findMany({
    orderBy: { name: "asc" },
    include: {
      images: { orderBy: { order: "asc" } },
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  return NextResponse.json({ destinations });
}


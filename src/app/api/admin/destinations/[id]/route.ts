import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const bodySchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(20).max(5000),
  island: z.enum([
    "SUMATRA",
    "JAVA",
    "KALIMANTAN",
    "SULAWESI",
    "BALI_NUSA_TENGGARA",
    "MALUKU",
    "PAPUA",
  ]),
  price: z.number().int().positive().optional(),
  imageUrls: z.array(z.string().url()).min(1),
  categories: z.array(z.enum(["BEACH", "MOUNTAIN", "CULTURE"])).min(1),
  mapEmbedUrl: z.union([z.literal(""), z.string().url().includes("google.com/maps/embed")]).optional(),
});

async function ensureAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return null;
  }
  return session;
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await ensureAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });

  const payload = (await req.json().catch(() => null)) as unknown;
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const categoryRows = await prisma.category.findMany({
    where: { type: { in: parsed.data.categories } },
    select: { id: true },
  });

  if (categoryRows.length === 0) {
    return NextResponse.json({ error: "No matching categories found." }, { status: 400 });
  }

  const destination = await prisma.destination.update({
    where: { id: params.id },
    data: {
      name: parsed.data.title,
      location: parsed.data.island.replaceAll("_", " "),
      island: parsed.data.island,
      startingPrice: parsed.data.price ?? null,
      shortDesc: parsed.data.description.slice(0, 160),
      description: parsed.data.description,
      howToGetThere: parsed.data.mapEmbedUrl || null,
      categories: {
        deleteMany: {},
        create: categoryRows.map((row) => ({ categoryId: row.id })),
      },
      images: {
        deleteMany: {},
        create: parsed.data.imageUrls.map((url, index) => ({
          url,
          alt: `${parsed.data.title} image ${index + 1}`,
          order: index,
        })),
      },
    },
  });

  return NextResponse.json({ destination });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await ensureAdmin();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 403 });

  await prisma.destination.delete({
    where: { id: params.id },
  });

  return NextResponse.json({ ok: true });
}

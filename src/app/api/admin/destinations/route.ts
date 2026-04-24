import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const payload = (await req.json().catch(() => null)) as unknown;
  const parsed = bodySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { title, description, island, price, imageUrls, categories, mapEmbedUrl } = parsed.data;
  const baseSlug = slugify(title);

  const existingCount = await prisma.destination.count({
    where: { slug: { startsWith: baseSlug } },
  });
  const slug = existingCount === 0 ? baseSlug : `${baseSlug}-${existingCount + 1}`;

  const categoryRows = await prisma.category.findMany({
    where: { type: { in: categories } },
    select: { id: true, type: true },
  });

  if (categoryRows.length === 0) {
    return NextResponse.json(
      { error: "No matching categories found in database." },
      { status: 400 },
    );
  }

  const destination = await prisma.destination.create({
    data: {
      slug,
      name: title,
      location: island.replaceAll("_", " "),
      island,
      startingPrice: price ?? null,
      shortDesc: description.slice(0, 160),
      description,
      howToGetThere: mapEmbedUrl || null,
      categories: {
        create: categoryRows.map((c) => ({
          categoryId: c.id,
        })),
      },
      images: {
        create: imageUrls.map((url, index) => ({
          url,
          alt: `${title} image ${index + 1}`,
          order: index,
        })),
      },
    },
    include: {
      images: true,
      categories: { include: { category: true } },
    },
  });

  return NextResponse.json({ destination }, { status: 201 });
}


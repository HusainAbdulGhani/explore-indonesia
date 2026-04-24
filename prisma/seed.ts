import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

function prismaClient() {
  const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Missing DATABASE_URL (or DIRECT_URL)");

  const pool = new Pool({
    connectionString,
    ssl:
      process.env.NODE_ENV === "production"
        ? { rejectUnauthorized: false }
        : undefined,
  });

  const adapter = new PrismaPg(pool);
  return { prisma: new PrismaClient({ adapter }), pool };
}

async function main() {
  const { prisma, pool } = prismaClient();

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "beach" },
      update: {},
      create: { slug: "beach", name: "Beach", type: "BEACH" },
    }),
    prisma.category.upsert({
      where: { slug: "mountain" },
      update: {},
      create: { slug: "mountain", name: "Mountain", type: "MOUNTAIN" },
    }),
    prisma.category.upsert({
      where: { slug: "culture" },
      update: {},
      create: { slug: "culture", name: "Culture", type: "CULTURE" },
    }),
  ]);

  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

  const data = [
    {
      slug: "bali-ubud",
      name: "Bali (Ubud & Rice Terraces)",
      location: "Gianyar, Bali",
      island: "BALI_NUSA_TENGGARA" as const,
      startingPrice: 1500000,
      shortDesc: "Emerald terraces, temples, and serene jungle stays.",
      description:
        "From the iconic Tegalalang rice terraces to hidden waterfalls and temples, Ubud blends nature and culture in a lush, soulful setting.",
      howToGetThere:
        "Fly into Ngurah Rai International Airport (DPS), then travel ~1.5–2 hours by car to Ubud.",
      latitude: -8.5069,
      longitude: 115.2625,
      categories: ["culture", "mountain"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=80",
          alt: "Bali rice terraces at sunrise",
        },
        {
          url: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1800&q=80",
          alt: "Temple scenery in Bali",
        },
      ],
    },
    {
      slug: "labuan-bajo",
      name: "Labuan Bajo",
      location: "Flores, East Nusa Tenggara",
      island: "BALI_NUSA_TENGGARA" as const,
      startingPrice: 2800000,
      shortDesc: "Gateway to Komodo: pink beaches and epic sunsets.",
      description:
        "A coastal town with sailing routes to Komodo National Park, island-hopping, and dramatic viewpoints over turquoise bays.",
      howToGetThere:
        "Fly into Komodo Airport (LBJ). Many flights connect via Bali or Jakarta. Harbor is minutes from town.",
      latitude: -8.4866,
      longitude: 119.889,
      categories: ["beach", "culture"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1540648639573-4b0ae7d7b4bb?auto=format&fit=crop&w=1800&q=80",
          alt: "Sailing near Labuan Bajo",
        },
        {
          url: "https://images.unsplash.com/photo-1583413238125-25be1f622df9?auto=format&fit=crop&w=1800&q=80",
          alt: "Viewpoints over islands in Flores",
        },
      ],
    },
    {
      slug: "raja-ampat",
      name: "Raja Ampat",
      location: "West Papua",
      island: "PAPUA" as const,
      startingPrice: 6000000,
      shortDesc: "World-class reefs and limestone islets in crystal seas.",
      description:
        "A remote paradise famed for biodiversity, pristine coral gardens, and dramatic karst formations rising from turquoise waters.",
      howToGetThere:
        "Fly to Sorong (SOQ), then take a ferry/boat to Waisai and onward transfers to islands/resorts.",
      latitude: -0.233,
      longitude: 130.522,
      categories: ["beach"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1544551763-cede6f9fdae4?auto=format&fit=crop&w=1800&q=80",
          alt: "Raja Ampat islands and lagoon",
        },
        {
          url: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1800&q=80",
          alt: "Tropical water and islands",
        },
      ],
    },
    {
      slug: "borobudur",
      name: "Borobudur Temple",
      location: "Magelang, Central Java",
      island: "JAVA" as const,
      startingPrice: 800000,
      shortDesc: "Ancient stupas and sunrise over misty valleys.",
      description:
        "The world’s largest Buddhist temple, featuring intricate reliefs and a breathtaking sunrise experience (when available).",
      howToGetThere:
        "Fly to Yogyakarta (YIA/JOG), then travel ~1–1.5 hours by car to Borobudur.",
      latitude: -7.6079,
      longitude: 110.2038,
      categories: ["culture"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=80",
          alt: "Borobudur stupas at sunrise",
        },
        {
          url: "https://images.unsplash.com/photo-1594751543129-6701ad444259?auto=format&fit=crop&w=1800&q=80",
          alt: "Stone reliefs of Borobudur",
        },
      ],
    },
    {
      slug: "bromo-tengger-semeru",
      name: "Bromo Tengger Semeru",
      location: "East Java",
      island: "JAVA" as const,
      startingPrice: 1200000,
      shortDesc: "Volcanic sunrise, sea of sand, and rugged peaks.",
      description:
        "An iconic volcanic landscape with sunrise viewpoints, crater hikes, and surreal desert-like plains.",
      howToGetThere:
        "Common base towns: Malang or Probolinggo. Join a tour or hire a driver/jeep to viewpoints and crater.",
      latitude: -7.9425,
      longitude: 112.953,
      categories: ["mountain"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1800&q=80",
          alt: "Mount Bromo at sunrise",
        },
        {
          url: "https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format&fit=crop&w=1800&q=80",
          alt: "Jeep trails in Bromo sea of sand",
        },
      ],
    },
    {
      slug: "gili-trawangan",
      name: "Gili Trawangan",
      location: "North Lombok, West Nusa Tenggara",
      island: "BALI_NUSA_TENGGARA" as const,
      startingPrice: 1700000,
      shortDesc: "Sandy lanes, blue water, and laid-back island nights.",
      description:
        "A small island known for snorkeling, sunsets, and car-free exploration by bicycle or cidomo.",
      howToGetThere:
        "Fast boat from Bali (Padang Bai/Serangan) or drive to Bangsal Harbor in Lombok then boat to Gili.",
      latitude: -8.3517,
      longitude: 116.038,
      categories: ["beach"],
      images: [
        {
          url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=80",
          alt: "Tropical beach scene",
        },
        {
          url: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1800&q=80",
          alt: "Sunset over the sea",
        },
      ],
    },
  ];

  for (const d of data) {
    const destination = await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {
        name: d.name,
        location: d.location,
        island: d.island,
        startingPrice: d.startingPrice,
        shortDesc: d.shortDesc,
        description: d.description,
        howToGetThere: d.howToGetThere,
        latitude: d.latitude,
        longitude: d.longitude,
      },
      create: {
        slug: d.slug,
        name: d.name,
        location: d.location,
        island: d.island,
        startingPrice: d.startingPrice,
        shortDesc: d.shortDesc,
        description: d.description,
        howToGetThere: d.howToGetThere,
        latitude: d.latitude,
        longitude: d.longitude,
      },
    });

    // reset relations for idempotent seeding
    await prisma.destinationCategory.deleteMany({
      where: { destinationId: destination.id },
    });
    await prisma.destinationImage.deleteMany({
      where: { destinationId: destination.id },
    });

    await prisma.destinationCategory.createMany({
      data: d.categories.map((slug) => ({
        destinationId: destination.id,
        categoryId: bySlug[slug].id,
      })),
      skipDuplicates: true,
    });

    await prisma.destinationImage.createMany({
      data: d.images.map((img, idx) => ({
        destinationId: destination.id,
        url: img.url,
        alt: img.alt,
        order: idx,
      })),
    });
  }

  await prisma.$disconnect();
  await pool.end();
}

main()
  .then(() => {
    console.log("Seed complete.");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });


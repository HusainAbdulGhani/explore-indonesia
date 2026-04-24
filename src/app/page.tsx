import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { MotionFade } from "./motion-fade";

export default async function Home() {
  const featured = await prisma.destination.findMany({
    orderBy: [{ reviews: { _count: "desc" } }, { createdAt: "desc" }],
    take: 3,
    include: {
      images: { orderBy: { order: "asc" }, take: 1 },
      categories: { include: { category: true } },
    },
  });

  return (
    <div className="pb-14">
      <section className="relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2400&q=80"
          alt="Lush Indonesian landscape"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/40 to-background" />
        <div className="relative container py-24 md:py-32">
          <MotionFade>
            <Badge variant="secondary" className="bg-secondary/20 text-white border-white/20">
              Premium archipelago journeys
            </Badge>
            <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-semibold tracking-tight text-white">
              Discover the Hidden Gems of Indonesia
            </h1>
            <p className="mt-5 max-w-2xl text-white/85 text-base md:text-lg">
              Curated destinations across beaches, mountains, and heritage trails.
              Plan your next unforgettable route through the islands.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/destinations"
                className="inline-flex h-12 items-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Explore Destinations
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex h-12 items-center rounded-xl border border-white/40 px-5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Start your account
              </Link>
            </div>
          </MotionFade>
        </div>
      </section>

      <section className="container mt-12">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-sm text-muted-foreground">Featured</div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Featured Destinations
            </h2>
          </div>
          <Link href="/destinations" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((item, idx) => (
            <MotionFade key={item.id} delay={idx * 0.08}>
              <Link
                href={`/destinations/${item.id}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              >
                <div className="relative aspect-[16/10] bg-muted/50">
                  {item.images[0] ? (
                    <Image
                      src={item.images[0].url}
                      alt={item.images[0].alt ?? item.name}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : null}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold tracking-tight">{item.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.categories.slice(0, 3).map((c) => (
                      <Badge key={c.category.id} variant="outline">
                        {c.category.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            </MotionFade>
          ))}
        </div>
      </section>
    </div>
  );
}

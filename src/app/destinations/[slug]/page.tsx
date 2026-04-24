import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DestinationGallery } from "@/components/destinations/destination-gallery";
import { BookingForm } from "@/components/booking/booking-form";

const DestinationMap = dynamic(
  () => import("@/components/destinations/destination-map").then((mod) => mod.DestinationMap),
  { ssr: false },
);

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const destination = await prisma.destination.findFirst({
    where: {
      OR: [{ slug: params.slug }, { id: params.slug }],
    },
    select: {
      name: true,
      shortDesc: true,
    },
  });

  if (!destination) {
    return { title: "Destination not found • Explore Indonesia" };
  }

  return {
    title: `${destination.name} • Explore Indonesia`,
    description: destination.shortDesc ?? "Explore destinasi Indonesia",
  };
}

export default async function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = await prisma.destination.findFirst({
    where: {
      OR: [{ slug: params.slug }, { id: params.slug }],
    },
    include: {
      images: { orderBy: { order: "asc" } },
      categories: { include: { category: true } },
    },
  });

  if (!destination) notFound();

  return (
    <div className="container space-y-6 py-10">
      <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="text-sm text-muted-foreground">Destination Detail</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{destination.name}</h1>
        <p className="mt-2 text-muted-foreground">{destination.shortDesc ?? destination.description.slice(0, 180)}</p>
      </section>

      <DestinationGallery
        title={destination.name}
        images={destination.images.map((item) => ({
          id: item.id,
          url: item.url,
          alt: item.alt,
        }))}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 className="text-xl font-semibold tracking-tight">Tentang destinasi</h2>
          <p className="mt-3 whitespace-pre-line text-muted-foreground">{destination.description}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
            {destination.categories.map((item) => (
              <span key={item.categoryId} className="rounded-full border border-border bg-muted px-3 py-1">
                {item.category.name}
              </span>
            ))}
          </div>
          {destination.howToGetThere || (typeof destination.latitude === "number" && typeof destination.longitude === "number") ? (
            <div className="mt-6">
              <h3 className="mb-3 text-lg font-semibold tracking-tight">Interactive Map</h3>
              <DestinationMap
                title={destination.name}
                embedUrl={destination.howToGetThere}
                latitude={destination.latitude}
                longitude={destination.longitude}
              />
            </div>
          ) : null}
        </section>
        <BookingForm destinationId={destination.id} priceFrom={destination.startingPrice} />
      </div>
    </div>
  );
}

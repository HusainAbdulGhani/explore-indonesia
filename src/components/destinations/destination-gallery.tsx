import Image from "next/image";
import { shimmer, toBase64 } from "@/lib/shimmer";

type DestinationImage = {
  id: string;
  url: string;
  alt: string | null;
};

export function DestinationGallery({
  title,
  images,
}: {
  title: string;
  images: DestinationImage[];
}) {
  if (images.length === 0) return null;

  const main = images[0];
  const rest = images.slice(1, 5);

  return (
    <section className="space-y-3">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-muted">
        <Image
          src={main.url}
          alt={main.alt ?? title}
          fill
          className="object-cover"
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmer(1200, 675))}`}
          sizes="(max-width: 768px) 100vw, 1200px"
        />
      </div>
      {rest.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {rest.map((item) => (
            <div key={item.id} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={item.url}
                alt={item.alt ?? title}
                fill
                className="object-cover"
                placeholder="blur"
                blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmer(320, 240))}`}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

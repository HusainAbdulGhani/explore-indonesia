"use client";

export function DestinationMap({
  title,
  embedUrl,
  latitude,
  longitude,
}: {
  title: string;
  embedUrl?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}) {
  const fallbackSrc =
    typeof latitude === "number" && typeof longitude === "number"
      ? `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.06}%2C${latitude - 0.04}%2C${longitude + 0.06}%2C${latitude + 0.04}&layer=mapnik&marker=${latitude}%2C${longitude}`
      : null;

  const src = embedUrl || fallbackSrc;
  if (!src) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <iframe
        title={`Map ${title}`}
        src={src}
        className="h-[320px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

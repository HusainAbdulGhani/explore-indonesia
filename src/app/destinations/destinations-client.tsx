"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { AlertTriangle, Filter, RefreshCcw } from "lucide-react";

type ApiDestination = {
  id: string;
  slug: string;
  name: string;
  location: string;
  island:
    | "SUMATRA"
    | "JAVA"
    | "KALIMANTAN"
    | "SULAWESI"
    | "BALI_NUSA_TENGGARA"
    | "MALUKU"
    | "PAPUA";
  startingPrice: number | null;
  images: { id: string; url: string; alt: string | null; order: number }[];
  categories: {
    category: {
      id: string;
      slug: string;
      name: string;
      type: "BEACH" | "MOUNTAIN" | "CULTURE";
    };
  }[];
};

function islandLabel(island: ApiDestination["island"]) {
  switch (island) {
    case "BALI_NUSA_TENGGARA":
      return "Bali & Nusa Tenggara";
    case "KALIMANTAN":
      return "Kalimantan";
    case "MALUKU":
      return "Maluku";
    case "PAPUA":
      return "Papua";
    case "SULAWESI":
      return "Sulawesi";
    case "SUMATRA":
      return "Sumatra";
    case "JAVA":
      return "Java";
  }
}

function categoryVariant(type: "BEACH" | "MOUNTAIN" | "CULTURE") {
  if (type === "BEACH") return "secondary";
  if (type === "MOUNTAIN") return "primary";
  return "outline";
}

async function fetchDestinations() {
  const res = await fetch("/api/destinations", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch destinations");
  const json = (await res.json()) as { destinations: ApiDestination[] };
  return json.destinations;
}

export function DestinationsClient() {
  const [island, setIsland] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");

  const query = useQuery({
    queryKey: ["destinations"],
    queryFn: fetchDestinations,
  });

  const islands = useMemo(() => {
    const set = new Set<string>();
    (query.data ?? []).forEach((d) => set.add(d.island));
    return ["all", ...Array.from(set).sort()];
  }, [query.data]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    (query.data ?? []).forEach((d) =>
      d.categories.forEach((c) => set.add(c.category.type)),
    );
    return ["all", ...Array.from(set).sort()];
  }, [query.data]);

  const filtered = useMemo(() => {
    const list = query.data ?? [];
    return list.filter((d) => {
      const islandOk = island === "all" || d.island === island;
      const categoryOk =
        category === "all" ||
        d.categories.some((c) => c.category.type === category);
      return islandOk && categoryOk;
    });
  }, [query.data, island, category]);

  return (
    <div className="space-y-6">
      <FilterBar
        island={island}
        category={category}
        islands={islands}
        categories={categories}
        onChangeIsland={setIsland}
        onChangeCategory={setCategory}
        onReset={() => {
          setIsland("all");
          setCategory("all");
        }}
      />

      {query.isLoading ? <DestinationsSkeleton /> : null}

      {query.isError ? (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-muted/70">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <div className="font-medium tracking-tight">
                Couldn’t load destinations
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                Check that your Supabase database is reachable and seeded, then
                retry.
              </div>
              <div className="mt-4">
                <Button
                  variant="outline"
                  onClick={() => query.refetch()}
                  className="gap-2"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Retry
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {!query.isLoading && !query.isError ? (
        <>
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              destination{filtered.length === 1 ? "" : "s"}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
            }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      ) : null}
    </div>
  );
}

function FilterBar(props: {
  island: string;
  category: string;
  islands: string[];
  categories: string[];
  onChangeIsland: (v: string) => void;
  onChangeCategory: (v: string) => void;
  onReset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-muted/70">
            <Filter className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-medium">Filters</div>
            <div className="text-xs text-muted-foreground">
              Narrow the list by island and category
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-14">Island</span>
            <select
              className="h-11 min-w-[210px] rounded-xl border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={props.island}
              onChange={(e) => props.onChangeIsland(e.target.value)}
            >
              {props.islands.map((v) => (
                <option key={v} value={v}>
                  {v === "all" ? "All islands" : islandLabel(v as any)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground w-14">Category</span>
            <select
              className="h-11 min-w-[210px] rounded-xl border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={props.category}
              onChange={(e) => props.onChangeCategory(e.target.value)}
            >
              {props.categories.map((v) => (
                <option key={v} value={v}>
                  {v === "all"
                    ? "All categories"
                    : v[0] + v.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
          </div>

          <Button
            variant="outline"
            className="h-11"
            onClick={props.onReset}
            disabled={props.island === "all" && props.category === "all"}
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

function DestinationCard({ destination }: { destination: ApiDestination }) {
  const img = destination.images?.[0];
  const tags = destination.categories.map((c) => c.category);

  return (
    <motion.div
      layout
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: "easeOut" },
        },
        exit: { opacity: 0, y: 8, transition: { duration: 0.2 } },
      }}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <Link
        href={`/destinations/${destination.slug}`}
        className={cn(
          "group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-transform",
          "hover:-translate-y-0.5",
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/60">
          {img ? (
            <Image
              src={img.url}
              alt={img.alt ?? destination.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0 opacity-80" />
        </div>

        <div className="p-5">
          <div className="text-lg font-semibold tracking-tight">
            {destination.name}
          </div>
          <div className="mt-1 text-sm text-muted-foreground">
            {islandLabel(destination.island)}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.slice(0, 3).map((c) => (
              <Badge key={c.id} variant={categoryVariant(c.type) as any}>
                {c.name}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function DestinationsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
        >
          <Skeleton className="aspect-[16/10] w-full rounded-none" />
          <div className="p-5 space-y-3">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}


import { DestinationsClient } from "./destinations-client";

export const metadata = {
  title: "Destinations • Explore Indonesia",
};

export default function DestinationsPage() {
  return (
    <div className="container py-10">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="text-sm text-muted-foreground">Explore</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Destinations Across the Archipelago</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Discover curated places from beaches, mountains, and heritage trails. Use filters to narrow options and find your next route faster.
        </p>
      </div>

      <div className="mt-8">
        <DestinationsClient />
      </div>
    </div>
  );
}


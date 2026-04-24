import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-20">
      <div className="max-w-xl rounded-2xl border border-border bg-card p-8 shadow-soft">
        <div className="text-sm text-muted-foreground">404</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          This page drifted out to sea
        </h1>
        <p className="mt-2 text-muted-foreground">
          The route you’re looking for doesn’t exist (yet).
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Back to home
          </Link>
          <Link
            href="/destinations"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted/60"
          >
            Browse destinations
          </Link>
        </div>
      </div>
    </div>
  );
}


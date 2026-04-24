import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="container py-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Explore Indonesia. Crafted for discovery.
        </div>
        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/destinations"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Destinations
          </Link>
          <Link
            href="/auth/register"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Create account
          </Link>
        </div>
      </div>
    </footer>
  );
}


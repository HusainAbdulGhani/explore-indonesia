import { Loader2 } from "lucide-react";

export function GlobalLoader({ show, label = "Loading..." }: { show: boolean; label?: string }) {
  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-[2px]">
      <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-soft">
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

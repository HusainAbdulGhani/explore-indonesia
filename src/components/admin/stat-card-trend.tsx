import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

type StatCardTrendProps = {
  label: string;
  value: string;
  helper: string;
  trend: string;
  positive: boolean;
  icon: LucideIcon;
};

export function StatCardTrend({ label, value, helper, trend, positive, icon: Icon }: StatCardTrendProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">{label}</div>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="mt-1 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{helper}</div>
      <div
        className={[
          "mt-3 inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
          positive ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-700",
        ].join(" ")}
      >
        {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
        {trend} from last week
      </div>
    </div>
  );
}

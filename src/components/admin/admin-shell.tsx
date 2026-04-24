"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { adminNavItems } from "@/components/admin/constants";
import { Button } from "@/components/ui/button";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-8rem)] rounded-3xl border border-border bg-card shadow-soft">
      <aside
        className={[
          "relative border-r border-border bg-background/50 p-3 transition-all duration-300",
          collapsed ? "w-[84px]" : "w-[270px]",
        ].join(" ")}
      >
        <div className="mb-4 flex items-center justify-between gap-2 px-2 pt-1">
          <div className={collapsed ? "sr-only" : "block"}>
            <div className="text-sm text-muted-foreground">Admin Console</div>
            <div className="font-semibold tracking-tight">Explore Indonesia</div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
        <nav className="space-y-1.5">
          {adminNavItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <span className={collapsed ? "sr-only" : "inline"}>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1 p-4 md:p-6">{children}</section>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { signOut, useSession } from "next-auth/react";
import { ChevronDown, LogOut, ShieldCheck, User } from "lucide-react";

export function UserMenu() {
  const { data } = useSession();
  const [open, setOpen] = useState(false);
  const user = data?.user;

  if (!user) {
    return (
      <Link
        href="/auth/login"
        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-muted/70 hover:text-foreground transition-colors"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline">Login</span>
      </Link>
    );
  }

  const initials = user.name
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-xl px-2.5 py-2 hover:bg-muted/70 transition-colors"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground text-xs font-semibold">
          {initials || "U"}
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-soft z-50"
          >
            <div className="px-2 py-2 border-b border-border/70 mb-1">
              <div className="text-sm font-medium">{user.name ?? "Traveler"}</div>
              <div className="text-xs text-muted-foreground truncate">{user.email}</div>
            </div>

            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted/70"
              onClick={() => setOpen(false)}
            >
              <User className="h-4 w-4" />
              Profile
            </Link>

            {user.role === "ADMIN" ? (
              <Link
                href="/admin"
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted/70"
                onClick={() => setOpen(false)}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Dashboard
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-muted/70 text-left"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}


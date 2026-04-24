import Link from "next/link";
import { AuthShell } from "@/app/auth/_components/auth-shell";
import { LoginForm } from "./login-form";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to save favorites and review destinations."
    >
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading…</div>}>
        <LoginForm />
      </Suspense>
      <div className="mt-6 text-sm text-muted-foreground">
        New here?{" "}
        <Link
          href="/auth/register"
          className="text-foreground underline underline-offset-4"
        >
          Create an account
        </Link>
        .
      </div>
    </AuthShell>
  );
}


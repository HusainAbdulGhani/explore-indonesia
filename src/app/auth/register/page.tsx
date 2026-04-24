import Link from "next/link";
import { AuthShell } from "@/app/auth/_components/auth-shell";
import { RegisterForm } from "./register-form";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Join to save favorites and leave reviews."
    >
      <RegisterForm />
      <div className="mt-6 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/auth/login"
          className="text-foreground underline underline-offset-4"
        >
          Sign in
        </Link>
        .
      </div>
    </AuthShell>
  );
}


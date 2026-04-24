import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Profile • Explore Indonesia",
};

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/auth/login?callbackUrl=/profile");

  const accountType = session.user.role === "ADMIN" ? "Administrator" : "Traveler";

  return (
    <div className="container py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <div className="text-sm text-muted-foreground">Your profile</div>
            <CardTitle className="mt-1 text-2xl md:text-3xl">
              Welcome back, {session.user.name ?? "Traveler"}
            </CardTitle>
            <CardDescription>
              Keep your account details up to date and continue your journey across Indonesia.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-background p-4">
                <div className="text-xs text-muted-foreground">Name</div>
                <div className="mt-1 font-medium">{session.user.name ?? "-"}</div>
              </div>
              <div className="rounded-xl border border-border/70 bg-background p-4">
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="mt-1 font-medium break-all">{session.user.email ?? "-"}</div>
              </div>
              <div className="rounded-xl border border-border/70 bg-background p-4">
                <div className="text-xs text-muted-foreground">Account type</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-medium">{accountType}</span>
                  <Badge variant={session.user.role === "ADMIN" ? "default" : "secondary"}>
                    {session.user.role ?? "USER"}
                  </Badge>
                </div>
              </div>
              <div className="rounded-xl border border-border/70 bg-background p-4">
                <div className="text-xs text-muted-foreground">Status</div>
                <div className="mt-1 font-medium text-primary">Active account</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/destinations"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Browse Destinations
              </Link>
              {session.user.role === "ADMIN" ? (
                <Link
                  href="/admin"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/60"
                >
                  Open Admin Dashboard
                </Link>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Quick tips</CardTitle>
            <CardDescription>Recommended actions to make your experience smoother.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <div className="rounded-xl border border-border/70 bg-background p-4">
              Use filters in destinations page to quickly find beaches, mountains, or culture spots.
            </div>
            <div className="rounded-xl border border-border/70 bg-background p-4">
              Save your preferred route and compare islands before booking your next trip.
            </div>
            <div className="rounded-xl border border-border/70 bg-background p-4">
              {session.user.role === "ADMIN"
                ? "As admin, keep destination data complete so users can discover places faster."
                : "Need admin access? Contact support team if you manage destination inventory."}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


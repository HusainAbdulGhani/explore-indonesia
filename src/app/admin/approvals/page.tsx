import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { ApprovalsClient } from "./approvals-client";

export const metadata = {
  title: "Approvals • Explore Indonesia",
};

export default async function AdminApprovalsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/auth/login?callbackUrl=/admin/approvals");
  if (session.user.role !== "ADMIN") redirect("/");

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("destinations")
    .select("id,title,island,created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="container py-10">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="text-sm text-red-600">Gagal memuat approval queue: {error.message}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mb-6 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="text-sm text-muted-foreground">Superadmin</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Destination Approvals</h1>
        <p className="mt-2 text-muted-foreground">Setujui atau tolak konten destinasi sebelum dipublish.</p>
      </div>
      <ApprovalsClient initialItems={(data ?? []) as { id: string; title: string; island: string; created_at: string }[]} />
    </div>
  );
}

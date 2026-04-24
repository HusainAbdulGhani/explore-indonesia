import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { AdminDashboardClient } from "./admin-dashboard-client";

export const metadata = {
  title: "Admin Dashboard • Explore Indonesia",
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) redirect("/auth/login?callbackUrl=/admin");
  if (session.user.role !== "ADMIN") redirect("/");

  return <div className="container py-10"><AdminDashboardClient /></div>;
}


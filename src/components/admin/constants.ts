import { type IslandCode } from "@/components/admin/types";
import { BarChart3, CheckSquare, FolderTree, LayoutDashboard, MapPinned, Settings, Users } from "lucide-react";

export const islandLabels: Record<IslandCode, string> = {
  SUMATRA: "Sumatra",
  JAVA: "Java",
  KALIMANTAN: "Kalimantan",
  SULAWESI: "Sulawesi",
  BALI_NUSA_TENGGARA: "Bali & Nusa Tenggara",
  MALUKU: "Maluku",
  PAPUA: "Papua",
};

export const adminNavItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { label: "Manage Destinations", icon: MapPinned, href: "/admin" },
  { label: "Approvals", icon: CheckSquare, href: "/admin/approvals" },
  { label: "Categories", icon: FolderTree, href: "/admin/categories" },
  { label: "User Management", icon: Users, href: "/admin/users" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
] as const;

export const statTrendConfig = [
  { label: "Total destinations", trend: "+12%", icon: BarChart3, positive: true },
  { label: "Islands covered", trend: "+4%", icon: MapPinned, positive: true },
  { label: "With starting price", trend: "-2%", icon: FolderTree, positive: false },
] as const;

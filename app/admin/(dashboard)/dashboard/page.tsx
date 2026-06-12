import { requireAuth } from "@/lib/auth";
import DashboardClient from "./dashboard-client";

export default async function AdminDashboard() {
  await requireAuth();
  return <DashboardClient />;
}

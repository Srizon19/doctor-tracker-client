import { apiServer } from "@/lib/api.server";
import DashboardStats from "@/components/DashboardStats";


export default async function StatsSlot() {
  // Fetch only what we need
  const response = await apiServer('/dashboard/stats');
  return <DashboardStats stats={response.stats} />;
}
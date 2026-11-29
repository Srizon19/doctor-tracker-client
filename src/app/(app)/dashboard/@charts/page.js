import { apiServer } from "@/lib/api.server";
import DashboardCharts from "@/components/DashboardCharts";

export default async function ChartsSlot(params) {
    const response = await apiServer('/dashboard/stats');
    return <DashboardCharts charts={response.charts}></DashboardCharts>   
}
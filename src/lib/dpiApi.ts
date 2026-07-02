export type SummaryMetric = {
  label: string;
  value: string;
  description: string;
  icon: "users" | "activity" | "alert" | "chart";
};

export type DistributionMetric = {
  label: string;
  value: number;
  color: string;
};

export type DashboardStats = {
  summary: SummaryMetric[];
  distribution: DistributionMetric[];
  highlight: {
    label: string;
    title: string;
    description: string;
  };
  calculatedAt: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5088";

export async function getDashboardStats(): Promise<DashboardStats> {
  const response = await fetch(`${API_BASE_URL}/api/stats/public-dashboard`);

  if (!response.ok) {
    throw new Error(`API dashboard error: ${response.status}`);
  }

  return response.json();
}

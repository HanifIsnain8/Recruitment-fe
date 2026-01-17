"use client";

import StatsCard from "@/components/dashboard/StatsCard";
import { getAdminStats } from "@/services/StatsService";
import {
  UsersIcon,
  UserGroupIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const applicationStatusData = [
  { name: "Applied", value: 60 },
  { name: "Interview", value: 30 },
  { name: "Offer", value: 15 },
  { name: "Accepted", value: 25 },
  { name: "Rejected", value: 12 },
];

const COLORS = ["#3B82F6", "#F59E0B", "#6366F1", "#22C55E", "#EF4444"];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats()
      .then((data) => {
        setStats(data.stats);
        setChartData(data.applicationStatus);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalApplications = chartData.reduce(
    (total, item) => total + item.value,
    0,
  );

  if (loading) {
    return <div className="text-center py-10">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon={<UsersIcon className="w-8 h-8" />}
          value={stats.totalJob}
          label="Total Job"
          color="blue"
        />
        <StatsCard
          icon={<ClockIcon className="w-8 h-8" />}
          value={stats.jobOpen}
          label="Job Open"
          color="green"
        />
        <StatsCard
          icon={<UserGroupIcon className="w-8 h-8" />}
          value={stats.jobClosed}
          label="Job Closed"
          color="red"
        />
        <StatsCard
          icon={<UserGroupIcon className="w-8 h-8" />}
          value={stats.totalApplicants}
          label="Total Applicants"
          color="yellow"
        />
      </div>

      <div className="bg-white rounded-xl p-6 shadow">
        <h2 className="text-lg font-semibold mb-4 text-gray-900">
          Total Applications :{" "}
          <span className="text-blue-600 font-bold">{totalApplications}</span>
        </h2>

        <div className="h-80">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

import api from "@/lib/axios";

export interface AdminStats {
  totalJob: number;
  jobOpen: number;
  jobClosed: number;
  totalApplicants: number;
}

export interface ApplicationStatus {
  name: string;
  value: number;
}

export interface AdminStatsResponse {
  stats: AdminStats;
  applicationStatus: ApplicationStatus[];
}

export const getAdminStats = async (): Promise<AdminStatsResponse> => {
  const res = await api.get("/stats");

  return res.data.data;
};

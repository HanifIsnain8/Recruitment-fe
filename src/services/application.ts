import api from "@/lib/axios";

export const getApplicationById = async (applicationId: string) => {
  const res = await api.get(`/applications/${applicationId}`);
  return res.data.data;
}
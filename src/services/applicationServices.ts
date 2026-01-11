import api from "@/lib/axios";

export const getApplicationById = async (applicationId: string) => {
  const res = await api.get(`/applications/${applicationId}`);
  return res.data.data;
}

export const getApplicantsByJob = async (jobId: string) => {
  const res = await api.get(`/applications/job/${jobId}`);
  return res.data.data;
};

export const rejectApplication = async (applicationId: string,body: { reasonRejection: string }) => {
  const res = await api.post(`/applications/${applicationId}/reject`, body);
  return res.data.data;
}
import api from "@/lib/axios";
import { Job } from "@/types/job";

export async function getAllJobs(): Promise<Job[]> {
  const res = await api.get("/jobs");
  return res.data.data;
}

export async function getJobApplied(): Promise<Job[]> {
  const res = await api.get("/jobs/applied");
  return res.data.data;
}

export async function getJobById(jobId: string): Promise<Job> {
  const res = await api.get(`/jobs/${jobId}`);
  return res.data.data;
}

export const createJob = async (payload: any) => {
  const res = await api.post("/jobs", payload);
  console.log(payload);
  return res.data.data;
};

export const updateJob = async (jobId: string, payload: any) => {
  console.log("PAYLOAD", payload);
  const res = await api.put(`/jobs/${jobId}`, payload);
  return res.data.data;
};

export const deleteJob = async (jobId: string) => {
  const res = await api.delete(`/jobs/${jobId}`);
  return res.data.data;
}
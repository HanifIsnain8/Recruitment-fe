import api from "@/lib/axios";

export const createInterview = async (body: {
  applicationId: string;
  interviewType: string;
  scheduledAt: string;
  meetingLink: string;
}) => {
  const res = await api.post("/interviews", body);
  return res.data.data;
}

export const getInterviewsByJob = async (jobId: string) => {
  const res = await api.get(`/interviews?jobId=${jobId}`);
  return res.data.data;
}

export const getInterviewsByUserId = async () => {
  const res = await api.get(`/interviews/me`);
  console.log("res:", res);
  return res.data.data;
}

export const reschduleRequest = async (interviewId: string) => {
  const res = await api.put(`/interviews/${interviewId}/reschedule-request`);
  return res.data.data;
}

export const rescheduleInterview = async (
  interviewId: string,
  body: {
    interviewType: string;
    scheduledAt: string;
    meetingLink?: string;
  }
) => {
  console.log("body:", body);
  const res = await api.put(`/interviews/${interviewId}`, body);
  return res.data.data;
};

export const reviewInterview = async (
  interviewId: string,
  body: {
    notes: string;
  }
) => {
  const res = await api.put(`/interviews/${interviewId}/review`, body);
  return res.data.data;
};

export const completeInterview = async (interviewId: string) => {
  const res = await api.post(`/interviews/${interviewId}/complete`);
  return res.data.data;
};
import api from "@/lib/axios";

export const getOffersByJob = async (jobId: string) => {
  const res = await api.get(`/offers/job/${jobId}`);
  return res.data.data;
};

export const createOffer = async (body: {
  applicationId: string;
  salaryAmount: number;
  startDate: string;
  confirmDeadline: string;
}) => {
  console.log("body:", body);  
  const res = await api.post("/offers", body);
  return res.data.data;
};

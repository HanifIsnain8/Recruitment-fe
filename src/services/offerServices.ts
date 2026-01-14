import api from "@/lib/axios";

export const getOffersByJob = async (jobId: string) => {
  const res = await api.get(`/offers/job/${jobId}`);
  return res.data.data;
};

export const getOfferByUserId = async () => {
  const res = await api.get(`/offers/me`);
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

export const rejectOffer = async (offerId: string) => {
  const res = await api.post(`/offers/${offerId}/reject`);  
  return res.data.data;
};

export const acceptOffer = async (offerId: string) => {
  const res = await api.post(`/offers/${offerId}/accept`);  
  return res.data.data;
}

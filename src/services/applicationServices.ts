import api from "@/lib/axios";

export const getApplicationById = async (applicationId: string) => {
  const res = await api.get(`/applications/${applicationId}`);
  return res.data.data;
};

export const applyJob = async (
  jobId: string,
  files: {
    motivation?: File;
    cv?: File;
    portfolio?: File;
  },
) => {
  const formData = new FormData();

  formData.append("jobId", jobId);

  if (files.motivation) {
    formData.append("motivation", files.motivation);
  }
  if (files.cv) {
    formData.append("cv", files.cv);
  }
  if (files.portfolio) {
    formData.append("portfolio", files.portfolio);
  }
  console.log("Form Data:", formData);

  const res = await api.post("/applications", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data.data;
};

export async function updateApplication(
  applicationId: string,
  files: {
    motivation?: File;
    cv?: File;
    portfolio?: File;
  },
) {
  const formData = new FormData();

  if (files.motivation) {
    formData.append("motivation", files.motivation);
  }

  if (files.cv) {
    formData.append("cv", files.cv);
  }

  if (files.portfolio) {
    formData.append("portfolio", files.portfolio);
  }

  const res = await api.put(`/applications/${applicationId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data.data;
}

export const getApplicantsByJob = async (jobId: string) => {
  const res = await api.get(`/applications?jobId=${jobId}`);
  return res.data.data;
};

export const rejectApplication = async (
  applicationId: string,
  body: { reasonRejection: string },
) => {
  const res = await api.post(`/applications/${applicationId}/reject`, body);
  return res.data.data;
};

export const acceptApplication = async (applicationId: string) => {
  const res = await api.post(`/applications/${applicationId}/accept`);
  return res.data.data;
};

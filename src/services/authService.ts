import api from "@/lib/axios";

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  status: string;
  message: string;
  access_token: string;
  data: {
    userId: string;
    username: string;
    email: string;
    role: "ADMIN" | "APPLICANT";
    profile: {
      profileId: string;
      photoUrl: string;
      fullName: string;
      address: string;
      phoneNumber: string;
    };
  };
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const res = await api.post("/auth/login", payload);
  return res.data;
}

export async function register(payload: {
  username: string;
  email: string;
  password: string;
  fullName: string;
  address: string;
  phoneNumber: string;
}) {
  const res = await api.post("/auth/register", payload);
  return res.data;
}

export async function forgotPassword(payload: { email: string }) {
  const res = await api.post("/auth/forgot-password", payload);
  return res.data;
}

export async function resetPassword(payload: { token: string; newPassword: string }) {
  console.log("PAYLOAD",payload);
  const res = await api.post("/auth/reset-password", payload);
  return res.data;
}

export async function chanePassword(payload: { oldPassword: string; newPassword: string }) {
  const res = await api.put("/auth/change-password", payload);
  return res.data;
}
import api from "@/lib/axios";

export const getUserById = async (userId: string) => {
    const res = await api.get(`/users/${userId}`);
    return res.data.data;
};

export const updateUser = async (userId: string, payload: any) => {
    const res = await api.put(`/users/${userId}`, payload);
    return res.data.data;
};

export const getAllUsers = async () => {
    const res = await api.get("/users");
    return res.data.data;
};
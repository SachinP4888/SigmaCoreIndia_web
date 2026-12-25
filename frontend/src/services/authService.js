import { api } from "./api";

export const getSession = () => api.get("/auth/me");
export const login = (email, password) => api.post("/auth/login", { email, password });
export const logout = () => api.post("/auth/logout");
export const forgotPassword = (email) => api.post("/auth/forgot", { email });
export const resetPassword = (token, password) => api.post("/auth/reset", { token, password });

export const getAdmins = () => api.get("/admins");
export const createAdmin = (payload) => api.post("/admins", payload);
export const deleteAdmin = (id) => api.delete(`/admins?id=${encodeURIComponent(id)}`);

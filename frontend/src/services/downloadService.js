import { api } from "./api";

export const getDownloads = () => api.get("/downloads");
export const getDownloadById = (id) => api.get(`/downloads/${encodeURIComponent(id)}`);
export const createDownload = (download) => api.post("/downloads", download);
export const updateDownload = (id, download) => api.put(`/downloads/${id}`, download);
export const deleteDownload = (id) => api.delete(`/downloads/${id}`);

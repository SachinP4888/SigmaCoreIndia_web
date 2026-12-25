import { api } from "./api";

export const getTechnology = () => api.get("/technology");
export const updateTechnology = (data) => api.put("/technology", data);
export const resetTechnology = () => api.post("/technology/reset");

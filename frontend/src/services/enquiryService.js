import { api } from "./api";

export const sendEnquiry = (enquiry) => api.post("/enquiries", enquiry);
export const getEnquiries = () => api.get("/enquiries");
export const setEnquiryStatus = (id, status) => api.patch(`/enquiries/${id}`, { status });
export const deleteEnquiry = (id) => api.delete(`/enquiries/${id}`);

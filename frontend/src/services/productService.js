import { api } from "./api";

export const getProducts = () => api.get("/products");
export const getProductBySlug = (slug) => api.get(`/products/${encodeURIComponent(slug)}`);
export const getProductById = (id) => api.get(`/products/${encodeURIComponent(id)}`);
export const createProduct = (product) => api.post("/products", product);
export const updateProduct = (id, product) => api.put(`/products/${id}`, product);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

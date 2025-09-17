import api from "./api";
import { getToken } from "./authApi";

export const getProducts = async (filters = {}) => {
  const query = {};
  if (filters.name) query.name = filters.name;
  if (filters.description) query.description = filters.description;
  if (filters.minPrice !== "" && filters.minPrice !== undefined)
    query.minPrice = parseFloat(filters.minPrice);
  if (filters.maxPrice !== "" && filters.maxPrice !== undefined)
    query.maxPrice = parseFloat(filters.maxPrice);

  const res = await api.get("/products", { params: query });
  return res.data;
};

export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

export const addProduct = async (product) => {
  const token = getToken();
  if (!token) throw new Error("Unauthorized - please login first");

  const res = await api.post("/products", product, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateProduct = async (id, updates) => {
  const token = getToken();
  if (!token) throw new Error("Unauthorized - please login first");

  const res = await api.patch(`/products/${id}`, updates, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const deleteProduct = async (id) => {
  const token = getToken();
  if (!token) throw new Error("Unauthorized - please login first");

  const res = await api.delete(`/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
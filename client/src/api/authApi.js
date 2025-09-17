import api from "./api";

export const registerUser = async (username, password) => {
  const res = await api.post("/auth/register", { username, password });
  return res.data;
};

export const loginUser = async (username, password) => {
  const res = await api.post("/auth/login", { username, password });
  
  localStorage.setItem("token", res.data.access_token);
  return res.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};

export const getToken = () => {
  return localStorage.getItem("token");
};

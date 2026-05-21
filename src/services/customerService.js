import axios from "axios";

// In production (Vercel), set REACT_APP_API_URL to your backend URL.
// In development, proxy handles it (empty string = relative URL).
const BASE_URL = process.env.REACT_APP_API_URL || "";

const API = axios.create({ baseURL: `${BASE_URL}/customers` });

export const getCustomers = (mobile = "") => API.get(`/?mobile=${mobile}`);
export const addCustomer = (data) => API.post("/", data);
export const updateCustomer = (id, data) => API.put(`/${id}`, data);
export const deleteCustomer = (id) => API.delete(`/${id}`);

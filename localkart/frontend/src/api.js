import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:8080/api" });

export const setAuthToken = token => {
  if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete API.defaults.headers.common["Authorization"];
};

export const register = data => API.post('/auth/register', data);
export const login = data => API.post('/auth/login', data);
export const getShops = () => API.get('/shops');
export const getProducts = shopId => API.get(`/shops/${shopId}/products`);
export const placeOrder = data => API.post('/orders', data);

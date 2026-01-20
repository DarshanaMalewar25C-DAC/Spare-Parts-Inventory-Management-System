import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080",
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (error) => {
    const res = error.response;
    if (!res) {
      return Promise.reject({ message: "Network error" });
    }
    const data = res.data || {};
    return Promise.reject({
      status: res.status,
      message: data.message || "Error",
      validationErrors: data.validationErrors || null,
    });
  }
);

export default axiosClient;

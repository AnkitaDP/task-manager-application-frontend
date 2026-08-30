import axios from "axios";

const api = axios.create({
  baseURL: "https://task-manager-application-0801.onrender.com",
});

api.interceptors.request.use(
  (config) => {
    const username = sessionStorage.getItem("username");
    const password = sessionStorage.getItem("password");

    if (username && password) {
      config.auth = {
        username,
        password,
      };
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("username");
      sessionStorage.removeItem("password");
    }

    return Promise.reject(error);
  },
);

export default api;

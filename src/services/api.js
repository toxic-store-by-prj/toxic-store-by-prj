import axios from "axios";

// ==========================================
// API INSTANCE
// ==========================================

const API = axios.create({
  baseURL:
    process.env.REACT_APP_API_URL ||
    "http://localhost:5000/api",

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 10000,
});

// ==========================================
// REQUEST INTERCEPTOR
// ==========================================

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// RESPONSE INTERCEPTOR
// ==========================================

API.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 400:
          console.error(data?.message || "Bad Request");
          break;

        case 401:
          console.error(data?.message || "Unauthorized");

          localStorage.removeItem("token");
          localStorage.removeItem("user");

          // window.location.replace("/login");

          break;

        case 403:
          console.error(data?.message || "Forbidden");
          break;

        case 404:
          console.error(data?.message || "API Not Found");
          break;

        case 500:
          console.error(data?.message || "Internal Server Error");
          break;

        default:
          console.error(data?.message || "Something Went Wrong");
      }
    } else if (error.request) {
      console.error("Unable to connect to the server.");
    } else {
      console.error(error.message);
    }

    return Promise.reject(error);
  }
);

// ==========================================
// EXPORT
// ==========================================

export default API;
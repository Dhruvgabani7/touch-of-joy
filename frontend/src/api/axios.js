import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Only attach auth token for admin routes
api.interceptors.request.use(
  (config) => {
    if (config.url?.includes('/admin') || config.url?.includes('/contact') || config.url?.includes('/appointments')) {
      // Only add token for GET requests (admin fetching data) and admin login/setup
      const isAdminRoute = config.url?.includes('/admin');
      const isProtectedGet = config.method === 'get' && (config.url?.includes('/contact') || config.url?.includes('/appointments'));
      
      if (isAdminRoute || isProtectedGet) {
        const token = localStorage.getItem("adminToken");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

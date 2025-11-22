import axios, { AxiosInstance } from "axios";

// Remove trailing slash from API URL to prevent double slashes
const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

// Create axios instance with default config
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds
});

// Add request interceptor for logging (optional)
apiClient.interceptors.request.use(
  (config: any) => {
    // Log requests in development
    if (process.env.NODE_ENV === "development") {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response: any) => {
    // Log responses in development
    if (process.env.NODE_ENV === "development") {
      console.log(
        `[API Response] ${response.config.method?.toUpperCase()} ${response.config.url} - ${response.status}`,
      );
    }
    return response;
  },
  (error: any) => {
    if (error.response) {
      // Server responded with error status
      console.error(
        `[API Error] ${error.response.status}:`,
        error.response.data,
      );
    } else if (error.request) {
      // Request made but no response
      console.error("[Network Error]:", error.message);
    } else {
      // Something else happened
      console.error("[Error]:", error.message);
    }
    return Promise.reject(error);
  },
);

// Single place to configure the backend connection.
// Override at build/dev time with VITE_API_BASE_URL (see .env.example).
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

export const REQUEST_TIMEOUT_MS = 10000;

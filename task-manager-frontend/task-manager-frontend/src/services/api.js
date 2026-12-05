import axios from "axios";
import { API_BASE_URL, REQUEST_TIMEOUT_MS } from "../config/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

// Turns any Axios error into a message a person can act on.
export function getErrorMessage(error, fallback = "Something went wrong.") {
  if (error?.response) {
    const { status, data } = error.response;
    const serverMessage =
      (typeof data === "string" && data.length < 200 && data) ||
      data?.message ||
      data?.error;
    if (status === 404) return serverMessage || "That task no longer exists.";
    if (status === 400) return serverMessage || "The server rejected the data you sent.";
    if (status >= 500) return serverMessage || "The server hit an error. Try again in a moment.";
    return serverMessage || `${fallback} (HTTP ${status})`;
  }
  if (error?.code === "ECONNABORTED") {
    return "The server took too long to respond. Try again.";
  }
  if (error?.request) {
    return `Can't reach the server at ${API_BASE_URL}. Check that the backend is running and allows requests from this app (CORS).`;
  }
  return error?.message || fallback;
}

export default api;

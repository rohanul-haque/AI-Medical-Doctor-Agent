import axios, { type AxiosInstance } from "axios";

const BACKEND_URL: string | undefined = import.meta.env.VITE_BACKEND_URL;

if (!BACKEND_URL) {
  console.warn(
    "⚠️ REACT_APP_BACKEND_URL is not defined. Falling back to localhost.",
  );
}

const BASE_URL: string = BACKEND_URL ?? "http://localhost:8000";

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

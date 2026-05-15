import axios from "axios";
import { APP_API_BASE_URL, PIN_API_BASE_URL } from "../config/apiConfig";

const commonConfig = {
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
};

export const apiClient = axios.create({
  baseURL: APP_API_BASE_URL,
  ...commonConfig,
});

export const pinApiClient = axios.create({
  baseURL: PIN_API_BASE_URL,
  ...commonConfig,
});

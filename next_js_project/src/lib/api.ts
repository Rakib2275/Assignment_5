/* eslint-disable @typescript-eslint/no-explicit-any */
import { getAuthToken } from "@/utils/auth";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api` || "http://localhost:5000/api";

export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public data: unknown
  ) {
    const message =
      data && typeof data === "object" && "message" in data
        ? String(data.message)
        : "API Error";
    super(message);
  }
}

async function apiCall<T = any>(
  endpoint: string,
  options: RequestInit & { params?: Record<string, unknown> } = {}
): Promise<ApiResponse<T>> {
  const { params, headers = {}, ...otherOptions } = options;

  let url = `${API_URL}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, String(value));
      }
    });
    if (searchParams.toString()) {
      url += `?${searchParams.toString()}`;
    }
  }

  const token = getAuthToken();
  
  const allHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string>),
  };
  
  if (token) {
    allHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers: allHeaders,
    credentials: "include",
    ...otherOptions,
  });

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : { message: response.statusText || "Request failed" };

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data;
}

export const api = {
  get: <T = any>(endpoint: string, options?: RequestInit & { params?: Record<string, unknown> }) =>
    apiCall<T>(endpoint, { ...options, method: "GET" }),

  post: <T = any>(endpoint: string, body?: unknown, options?: RequestInit & { params?: Record<string, unknown> }) =>
    apiCall<T>(endpoint, { ...options, method: "POST", body: body ? JSON.stringify(body) : undefined }),

  put: <T = any>(endpoint: string, body?: unknown, options?: RequestInit & { params?: Record<string, unknown> }) =>
    apiCall<T>(endpoint, { ...options, method: "PUT", body: body ? JSON.stringify(body) : undefined }),

  patch: <T = any>(endpoint: string, body?: unknown, options?: RequestInit & { params?: Record<string, unknown> }) =>
    apiCall<T>(endpoint, { ...options, method: "PATCH", body: body ? JSON.stringify(body) : undefined }),

  delete: <T = any>(endpoint: string, options?: RequestInit & { params?: Record<string, unknown> }) =>
    apiCall<T>(endpoint, { ...options, method: "DELETE" }),
};

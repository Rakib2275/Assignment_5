// Use NEXT_PUBLIC_API_URL for client-side access; fall back to BACKEND_API_URL or localhost
const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.BACKEND_API_URL ||
  "http://localhost:5000";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: unknown;
};

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {}
): Promise<ApiResponse<T>> {
  const headers = new Headers(init.headers || {});

  if (init.body && !(headers.has("Content-Type"))) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${BACKEND_URL}${path}`, {
    ...init,
    credentials: "include",
    headers,
  });

  let payload: Partial<ApiResponse<T>> = {};

  try {
    payload = await response.json();
  } catch {
    payload = {};
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Request failed");
  }

  return payload as ApiResponse<T>;
}

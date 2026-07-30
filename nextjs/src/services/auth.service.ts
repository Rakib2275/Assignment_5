import { apiRequest } from "@/lib/api";
import type { AuthResponse, LoginPayload, RegisterPayload, UserProfileResponse } from "@/types/auth";

export async function loginUser(payload: LoginPayload) {
  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function registerUser(payload: RegisterPayload) {
  return apiRequest<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getCurrentUser() {
  return apiRequest<UserProfileResponse>("/api/auth/me");
}

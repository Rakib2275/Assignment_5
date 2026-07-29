import { apiRequest } from "@/lib/api";

export async function getAdminUsers() {
  return apiRequest<any[]>("/api/admin/users");
}

export async function updateAdminUserStatus(id: string, status: string) {
  return apiRequest<any>(`/api/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function getAdminProperties() {
  return apiRequest<any[]>("/api/admin/properties");
}

export async function getAdminRentals() {
  return apiRequest<any[]>("/api/admin/rentals");
}

import { apiRequest } from "@/lib/api";

export async function getProperties(query: Record<string, string | number | undefined> = {}) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  const suffix = params.toString() ? `?${params.toString()}` : "";

  return apiRequest<any[]>(`/api/properties${suffix}`);
}

export async function getPropertyById(id: string) {
  return apiRequest<any>(`/api/properties/${id}`);
}

export async function getCategories() {
  return apiRequest<any[]>("/api/categories");
}

export async function createProperty(payload: Record<string, unknown>) {
  return apiRequest<any>("/api/landlord/properties", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

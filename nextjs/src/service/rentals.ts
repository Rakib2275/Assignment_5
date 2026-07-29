import { apiRequest } from "@/lib/api";

export async function createRentalRequest(payload: {
  propertyId: string;
  message: string;
  moveInDate: string;
  durationMonth: number;
  totalAmount: number;
}) {
  return apiRequest<any>("/api/rentals", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getMyRentalRequests() {
  return apiRequest<any[]>("/api/rentals");
}

export async function getRentalRequestById(id: string) {
  return apiRequest<any>(`/api/rentals/${id}`);
}

export async function updateRentalRequestStatus(id: string, status: string) {
  return apiRequest<any>(`/api/landlord/requests/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

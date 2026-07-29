import { apiRequest } from "@/lib/api";

export async function createPayment(rentalRequestId: string) {
  return apiRequest<any>("/api/payments/create", {
    method: "POST",
    body: JSON.stringify({ rentalRequestId }),
  });
}

export async function getMyPayments() {
  return apiRequest<any[]>("/api/payments");
}

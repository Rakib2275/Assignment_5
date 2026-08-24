export type UserRole = "TENANT" | "LANDLORD" | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  image?: string;
  isBlocked?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    user: User;
  };
}

export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  image: string;
  propertyType: string;
  status?: "AVAILABLE" | "RENTED" | "UNAVAILABLE";
  bedrooms?: number;
  bathrooms?: number;
  isAvailable?: boolean;
  landlordId: string;
  categoryId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RentalRequest {
  id: string;
  tenantId: string;
  propertyId: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "ACTIVE" | "COMPLETED";
  moveInDate: string;
  moveOutDate?: string;
  createdAt?: string;
  updatedAt?: string;
  property?: Property;
  tenant?: User;
}

export interface Payment {
  id: string;
  rentalRequestId: string;
  amount: number;
  transactionId: string;
  method: "STRIPE" | "SSLCOMMERZ";
  provider: string;
  status: "PENDING" | "COMPLETED" | "FAILED";
  paidAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Review {
  id: string;
  propertyId: string;
  tenantId: string;
  rating: number;
  comment: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

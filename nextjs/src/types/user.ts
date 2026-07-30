export type UserRole = "TENANT" | "LANDLORD" | "ADMIN";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  activeStatus?: string;
};

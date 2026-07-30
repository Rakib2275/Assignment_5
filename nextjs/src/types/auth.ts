export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role?: string;
};

export type AuthResponse = {
  accessToken?: string;
  refreshToken?: string;
  user?: Record<string, unknown>;
};

export type UserProfileResponse = {
  profile: Record<string, unknown>;
};

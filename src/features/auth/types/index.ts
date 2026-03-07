export interface User {
  id: string;
  phone: string;
  name?: string;
  avatarUrl?: string;
  isProfileComplete: boolean;
  emergencyContacts?: EmergencyContact[];
  createdAt: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface OtpStartRequest {
  phone: string;
}

export interface OtpVerifyRequest {
  phone: string;
  code: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}

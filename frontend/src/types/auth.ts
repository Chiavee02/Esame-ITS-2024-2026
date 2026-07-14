export type Role = "DIPENDENTE" | "REFERENTE_ACADEMY";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};

export type AuthPayload = {
  user: User;
  token: string;
};

export type LoginRequest = {
  email: string;
  password: string;
  role: Role;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

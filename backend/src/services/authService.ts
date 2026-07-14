import { Role } from "@prisma/client";
import { LoginInput, RegisterInput } from "../schemas/authSchema";
import { userRepository } from "../repositories/userRepository";
import { AppError } from "../utils/appError";
import { hashPassword, verifyPassword } from "../utils/password";
import { signToken } from "../utils/token";

export const authService = {
  register: async (input: RegisterInput) => {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new AppError("Email is already registered", 409);
    }

    const passwordHash = await hashPassword(input.password);
    const user = await userRepository.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      passwordHash,
      role: Role.DIPENDENTE
    });

    const token = signToken({
      id: user.id,
      email: user.email,
      role: user.role
    });

    return { user, token };
  },

  login: async (input: LoginInput) => {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const passwordMatches = await verifyPassword(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw new AppError("Invalid credentials", 401);
    }

    if (user.role !== input.role) {
      throw new AppError("The selected access type does not match this account", 403);
    }

    const token = signToken({
      id: user.id,
      email: user.email,
      role: user.role
    });

    return {
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    };
  },

  getProfile: async (id: string) => {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError("Authenticated user was not found", 404);
    }

    return user;
  }
};

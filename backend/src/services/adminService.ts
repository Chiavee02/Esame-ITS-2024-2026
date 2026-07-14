import { Role } from "@prisma/client";
import { CreateAdminInput } from "../schemas/authSchema";
import { UserListQuery } from "../schemas/userSchema";
import { userRepository } from "../repositories/userRepository";
import { hashPassword } from "../utils/password";
import { AppError } from "../utils/appError";
import { getPaginationMeta } from "../utils/pagination";

export const adminService = {
  listUsers: async (query: UserListQuery) => {
    const result = await userRepository.list({ ...query, role: Role.DIPENDENTE });

    return {
      data: result.data,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  listAdmins: async (query: UserListQuery) => {
    const result = await userRepository.list({ ...query, role: Role.REFERENTE_ACADEMY });

    return {
      data: result.data,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  createAdmin: async (input: CreateAdminInput) => {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new AppError("Email is already registered", 409);
    }

    const passwordHash = await hashPassword(input.password);

    return userRepository.create({
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      passwordHash,
      role: Role.REFERENTE_ACADEMY
    });
  },

  getOverview: async () => {
    const [usersCount, adminsCount] = await Promise.all([
      userRepository.countByRole(Role.DIPENDENTE),
      userRepository.countByRole(Role.REFERENTE_ACADEMY)
    ]);

    return { usersCount, adminsCount };
  }
};

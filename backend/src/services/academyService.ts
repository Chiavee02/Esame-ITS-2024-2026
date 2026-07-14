import { Role } from "@prisma/client";
import { prisma } from "../config/prisma";
import { CreateAdminInput } from "../schemas/authSchema";
import { UserListQuery } from "../schemas/userSchema";
import { adminService } from "./adminService";
import { userRepository } from "../repositories/userRepository";
import { getPaginationMeta } from "../utils/pagination";

export const academyService = {
  listEmployees: async (query: UserListQuery) => {
    const result = await userRepository.list({ ...query, role: Role.DIPENDENTE });
    const stats = await Promise.all(
      result.data.map(async (employee) => {
        const [assignedCount, completedCount] = await Promise.all([
          prisma.courseAssignment.count({ where: { employeeId: employee.id } }),
          prisma.courseAssignment.count({
            where: { employeeId: employee.id, status: "COMPLETED" }
          })
        ]);
        return { ...employee, assignedCount, completedCount };
      })
    );

    return {
      data: stats,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  listReferents: (query: UserListQuery) => adminService.listAdmins(query),

  createReferent: (input: CreateAdminInput) => adminService.createAdmin(input)
};

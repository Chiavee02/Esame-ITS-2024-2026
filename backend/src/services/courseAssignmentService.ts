import { AssignmentStatus, Role } from "@prisma/client";
import { courseAssignmentRepository } from "../repositories/courseAssignmentRepository";
import { courseRepository } from "../repositories/courseRepository";
import { userRepository } from "../repositories/userRepository";
import {
  AssignmentQuery,
  CreateAssignmentInput,
  UpdateAssignmentInput
} from "../schemas/courseAssignmentSchema";
import { AppError } from "../utils/appError";
import { getPaginationMeta } from "../utils/pagination";

const validateAssignmentDates = (assignedAt: Date, dueDate: Date) => {
  if (dueDate < assignedAt) {
    throw new AppError("La scadenza non puo essere precedente alla data di assegnazione", 400);
  }
};

const ensureAssignableEntities = async (
  courseId: string,
  employeeId: string,
  excludeAssignmentId?: string
) => {
  const [course, employee, duplicate] = await Promise.all([
    courseRepository.findById(courseId),
    userRepository.findById(employeeId),
    courseAssignmentRepository.findActiveDuplicate(courseId, employeeId, excludeAssignmentId)
  ]);

  if (!course) {
    throw new AppError("Corso non trovato", 404);
  }
  if (!course.active) {
    throw new AppError("Un corso non attivo non puo essere assegnato", 409);
  }
  if (!employee || employee.role !== Role.DIPENDENTE) {
    throw new AppError("Dipendente non valido", 400);
  }
  if (duplicate) {
    throw new AppError("Esiste gia una assegnazione attiva per questo corso e dipendente", 409);
  }
};

export const courseAssignmentService = {
  refreshExpired: () => courseAssignmentRepository.refreshExpired(),

  list: async (query: AssignmentQuery, user: Express.User) => {
    await courseAssignmentRepository.refreshExpired();
    const result = await courseAssignmentRepository.list(query, user);
    return {
      data: result.data,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  getById: async (id: string, user: Express.User) => {
    await courseAssignmentRepository.refreshExpired();
    const assignment = await courseAssignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError("Assegnazione non trovata", 404);
    }

    if (user.role === Role.DIPENDENTE && assignment.employeeId !== user.id) {
      throw new AppError("Non puoi visualizzare questa assegnazione", 403);
    }

    return assignment;
  },

  create: async (input: CreateAssignmentInput, assignedById: string) => {
    const assignedAt = input.assignedAt ?? new Date();
    validateAssignmentDates(assignedAt, input.dueDate);
    await ensureAssignableEntities(input.courseId, input.employeeId);

    return courseAssignmentRepository.create({ ...input, assignedAt }, assignedById);
  },

  update: async (id: string, input: UpdateAssignmentInput) => {
    const assignment = await courseAssignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError("Assegnazione non trovata", 404);
    }
    if (assignment.status === AssignmentStatus.CANCELLED) {
      throw new AppError("Una assegnazione annullata non puo essere modificata", 409);
    }
    if (assignment.status === AssignmentStatus.COMPLETED) {
      throw new AppError("Una assegnazione completata non puo essere modificata", 409);
    }

    const nextCourseId = input.courseId ?? assignment.courseId;
    const nextEmployeeId = input.employeeId ?? assignment.employeeId;
    const nextAssignedAt = input.assignedAt ?? assignment.assignedAt;
    const nextDueDate = input.dueDate ?? assignment.dueDate;

    validateAssignmentDates(nextAssignedAt, nextDueDate);
    await ensureAssignableEntities(nextCourseId, nextEmployeeId, id);

    return courseAssignmentRepository.update(id, input);
  },

  complete: async (id: string, user: Express.User) => {
    const assignment = await courseAssignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError("Assegnazione non trovata", 404);
    }
    if (assignment.employeeId !== user.id) {
      throw new AppError("Puoi completare soltanto le tue assegnazioni", 403);
    }
    if (assignment.status === AssignmentStatus.CANCELLED) {
      throw new AppError("Una assegnazione annullata non puo essere completata", 409);
    }
    if (assignment.status === AssignmentStatus.COMPLETED) {
      return assignment;
    }

    const completedAt = new Date();
    if (completedAt < assignment.assignedAt) {
      throw new AppError("La data di completamento non puo precedere l'assegnazione", 409);
    }

    return courseAssignmentRepository.complete(id, completedAt);
  },

  cancel: async (id: string) => {
    const assignment = await courseAssignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError("Assegnazione non trovata", 404);
    }
    if (assignment.status === AssignmentStatus.COMPLETED) {
      throw new AppError("Una assegnazione completata non puo essere annullata", 409);
    }
    if (assignment.status === AssignmentStatus.CANCELLED) {
      return assignment;
    }

    return courseAssignmentRepository.cancel(id, new Date());
  }
};

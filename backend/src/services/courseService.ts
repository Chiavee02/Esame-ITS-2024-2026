import { Role } from "@prisma/client";
import { categoryRepository } from "../repositories/categoryRepository";
import { courseRepository } from "../repositories/courseRepository";
import { CourseQuery, CreateCourseInput, UpdateCourseInput } from "../schemas/courseSchema";
import { AppError } from "../utils/appError";
import { getPaginationMeta } from "../utils/pagination";

export const courseService = {
  list: async (query: CourseQuery, user: Express.User) => {
    const result = await courseRepository.list(query, user);
    return {
      data: result.data,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  getById: async (id: string, user: Express.User) => {
    const course = await courseRepository.findById(id);
    if (!course) {
      throw new AppError("Corso non trovato", 404);
    }

    if (user.role === Role.DIPENDENTE) {
      const hasCourse = await courseRepository.employeeHasCourse(id, user.id);
      if (!hasCourse) {
        throw new AppError("Non puoi visualizzare questo corso", 403);
      }
    }

    return course;
  },

  create: async (input: CreateCourseInput, createdById: string) => {
    const category = await categoryRepository.findById(input.categoryId);
    if (!category || !category.active) {
      throw new AppError("Categoria non valida o non attiva", 400);
    }

    return courseRepository.create(input, createdById);
  },

  update: async (id: string, input: UpdateCourseInput) => {
    await courseService.getById(id, {
      id: "",
      email: "",
      role: Role.REFERENTE_ACADEMY
    });

    if (input.categoryId) {
      const category = await categoryRepository.findById(input.categoryId);
      if (!category || !category.active) {
        throw new AppError("Categoria non valida o non attiva", 400);
      }
    }

    return courseRepository.update(id, input);
  },

  delete: async (id: string) => {
    const course = await courseRepository.findById(id);
    if (!course) {
      throw new AppError("Corso non trovato", 404);
    }

    const assignments = await courseRepository.countAssignments(id);
    if (assignments > 0) {
      throw new AppError(
        "Il corso ha assegnazioni collegate: disattivalo invece di eliminarlo.",
        409
      );
    }

    return courseRepository.delete(id);
  },

  setActive: async (id: string, active: boolean) => {
    const course = await courseRepository.findById(id);
    if (!course) {
      throw new AppError("Corso non trovato", 404);
    }

    return courseRepository.setActive(id, active);
  }
};

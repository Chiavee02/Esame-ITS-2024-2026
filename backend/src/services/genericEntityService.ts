import { Prisma } from "@prisma/client";
import {
  CreateGenericEntityInput,
  GenericEntityQuery,
  UpdateGenericEntityInput
} from "../schemas/genericEntitySchema";
import { genericEntityRepository } from "../repositories/genericEntityRepository";
import { AppError } from "../utils/appError";
import { getPaginationMeta } from "../utils/pagination";

const isNotFoundError = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025";

export const genericEntityService = {
  list: async (query: GenericEntityQuery) => {
    const result = await genericEntityRepository.list(query);

    return {
      data: result.data,
      meta: getPaginationMeta(result.page, result.limit, result.total)
    };
  },

  getById: async (id: string) => {
    const entity = await genericEntityRepository.findById(id);
    if (!entity) {
      throw new AppError("Generic record was not found", 404);
    }

    return entity;
  },

  create: (input: CreateGenericEntityInput) => genericEntityRepository.create(input),

  update: async (id: string, input: UpdateGenericEntityInput) => {
    try {
      return await genericEntityRepository.update(id, input);
    } catch (error) {
      if (isNotFoundError(error)) {
        throw new AppError("Generic record was not found", 404);
      }
      throw error;
    }
  },

  delete: async (id: string) => {
    try {
      return await genericEntityRepository.delete(id);
    } catch (error) {
      if (isNotFoundError(error)) {
        throw new AppError("Generic record was not found", 404);
      }
      throw error;
    }
  }
};

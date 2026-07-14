import { categoryRepository } from "../repositories/categoryRepository";

export const categoryService = {
  listActive: () => categoryRepository.listActive()
};

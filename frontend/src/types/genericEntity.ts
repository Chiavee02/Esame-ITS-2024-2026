export type GenericStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

export type GenericEntity = {
  id: string;
  title: string;
  description: string | null;
  status: GenericStatus;
  createdAt: string;
  updatedAt: string;
};

export type GenericEntityFormData = {
  title: string;
  description?: string;
  status: GenericStatus;
};

export type GenericEntityQuery = {
  page?: number;
  limit?: number;
  search?: string;
  status?: GenericStatus | "";
  sortBy?: "title" | "status" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
  startDate?: string;
  endDate?: string;
};

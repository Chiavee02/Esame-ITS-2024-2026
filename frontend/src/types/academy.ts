import { User } from "./auth";

export type AssignmentStatus = "ASSIGNED" | "COMPLETED" | "EXPIRED" | "CANCELLED";

export type Category = {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  durationHours: number;
  mandatory: boolean;
  active: boolean;
  createdById: string | null;
  createdAt: string;
  updatedAt: string;
  category: Category;
  createdBy?: User | null;
  _count?: {
    assignments: number;
  };
};

export type CourseFormData = {
  title: string;
  description: string;
  categoryId: string;
  durationHours: number;
  mandatory: boolean;
  active: boolean;
};

export type CourseAssignment = {
  id: string;
  courseId: string;
  employeeId: string;
  assignedById: string | null;
  assignedAt: string;
  dueDate: string;
  status: AssignmentStatus;
  completedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
  course: Course;
  employee: User;
  assignedBy?: User | null;
};

export type AssignmentFormData = {
  courseId: string;
  employeeId: string;
  assignedAt?: string;
  dueDate: string;
};

export type EmployeeWithStats = User & {
  assignedCount: number;
  completedCount: number;
};

export type AcademySummary = {
  employees: number;
  activeCourses: number;
  totalAssignments: number;
  completedAssignments: number;
  expiredAssignments: number;
  completionPercentage: number;
};

export type AcademyStatisticRow = {
  month: string;
  categoryId: string;
  category: string;
  assignedCount: number;
  completedCount: number;
  completionPercentage: number;
};

export type AcademyStatistics = {
  summary: AcademySummary;
  items: AcademyStatisticRow[];
};

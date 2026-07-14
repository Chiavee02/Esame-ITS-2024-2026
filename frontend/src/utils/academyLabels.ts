import { AssignmentStatus, Course } from "../types/academy";
import { Role } from "../types/auth";

export const roleLabel = (role: Role) =>
  role === "REFERENTE_ACADEMY" ? "Referente Academy" : "Dipendente";

export const statusLabel = (status: AssignmentStatus) => {
  const labels: Record<AssignmentStatus, string> = {
    ASSIGNED: "Assegnato",
    COMPLETED: "Completato",
    EXPIRED: "Scaduto",
    CANCELLED: "Annullato"
  };
  return labels[status];
};

export const statusTone = (status: AssignmentStatus) => {
  if (status === "COMPLETED") {
    return "success";
  }
  if (status === "EXPIRED" || status === "CANCELLED") {
    return "warning";
  }
  return "neutral";
};

export const courseStateLabel = (course: Pick<Course, "active">) =>
  course.active ? "Attivo" : "Non attivo";

export const courseMandatoryLabel = (course: Pick<Course, "mandatory">) =>
  course.mandatory ? "Obbligatorio" : "Facoltativo";

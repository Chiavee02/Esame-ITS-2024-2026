import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { academyApi } from "../../api/academyApi";
import { courseApi } from "../../api/courseApi";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { Alert, Button, Card, Loader, Select } from "../../components/ui";
import { assignmentFormSchema, AssignmentFormValues } from "../../schemas/assignmentSchema";
import { Course, EmployeeWithStats } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { getFullName } from "../../utils/format";

const today = () => new Date().toISOString().slice(0, 10);

export const AssignmentFormPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [employees, setEmployees] = useState<EmployeeWithStats[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentFormSchema),
    defaultValues: {
      courseId: "",
      employeeId: searchParams.get("employeeId") ?? "",
      assignedAt: today(),
      dueDate: today()
    }
  });

  useEffect(() => {
    void Promise.all([
      courseApi.list({ page: 1, limit: 100, active: true }).then((r) => setCourses(r.data)),
      academyApi.listEmployees({ page: 1, limit: 100 }).then((r) => setEmployees(r.data))
    ]);
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const assignment = await courseAssignmentApi.getById(id);
        reset({
          courseId: assignment.courseId,
          employeeId: assignment.employeeId,
          assignedAt: assignment.assignedAt.slice(0, 10),
          dueDate: assignment.dueDate.slice(0, 10)
        });
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Assegnazione non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id, reset]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const payload = {
        ...values,
        assignedAt: values.assignedAt,
        dueDate: values.dueDate
      };
      const saved = id ? await courseAssignmentApi.update(id, payload) : await courseAssignmentApi.create(payload);
      navigate(`/academy/assignments/${saved.id}`);
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Salvataggio non completato"));
    }
  });

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Assegnazioni</span><h1>{id ? "Modifica assegnazione" : "Nuova assegnazione"}</h1></div></div>
      <Card>
        <form className="form" onSubmit={onSubmit}>
          {error ? <Alert variant="error" message={error} /> : null}
          <Select label="Dipendente" error={errors.employeeId?.message} options={[{ label: "Seleziona", value: "" }, ...employees.map((e) => ({ label: getFullName(e.firstName, e.lastName), value: e.id }))]} {...register("employeeId")} />
          <Select label="Corso attivo" error={errors.courseId?.message} options={[{ label: "Seleziona", value: "" }, ...courses.map((c) => ({ label: c.title, value: c.id }))]} {...register("courseId")} />
          <label className="field"><span className="field__label">Data assegnazione</span><input className="field__control" type="date" {...register("assignedAt")} />{errors.assignedAt ? <span className="field__error">{errors.assignedAt.message}</span> : null}</label>
          <label className="field"><span className="field__label">Scadenza</span><input className="field__control" type="date" {...register("dueDate")} />{errors.dueDate ? <span className="field__error">{errors.dueDate.message}</span> : null}</label>
          <div className="form__actions">
            <Button type="submit" isLoading={isSubmitting}>Salva</Button>
            <Button variant="secondary" onClick={() => navigate("/academy/assignments")}>Annulla</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

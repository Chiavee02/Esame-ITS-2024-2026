import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categoryApi } from "../../api/categoryApi";
import { courseApi } from "../../api/courseApi";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { academyApi } from "../../api/academyApi";
import { Alert, Badge, Button, ButtonLink, Card, ConfirmDialog, Loader, Pagination, SearchBar, Select, Table, TableColumn } from "../../components/ui";
import { PaginationMeta } from "../../types/api";
import { AssignmentStatus, Category, Course, CourseAssignment, EmployeeWithStats } from "../../types/academy";
import { statusLabel, statusTone } from "../../utils/academyLabels";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

const defaultMeta: PaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const AcademyAssignmentsPage = () => {
  const [assignments, setAssignments] = useState<CourseAssignment[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [employees, setEmployees] = useState<EmployeeWithStats[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<AssignmentStatus | "">("");
  const [categoryId, setCategoryId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [toCancel, setToCancel] = useState<CourseAssignment | null>(null);

  const load = async () => {
    try {
      setIsLoading(true);
      const result = await courseAssignmentApi.list({
        page, limit: meta.limit, status: status || undefined, categoryId: categoryId || undefined,
        courseId: courseId || undefined, employeeId: employeeId || undefined, month: month || undefined,
        search: search || undefined, sortBy: "dueDate", sortOrder: "asc"
      });
      setAssignments(result.data);
      setMeta(result.meta);
      setError(null);
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Assegnazioni non disponibili"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void Promise.all([
      categoryApi.list().then(setCategories),
      courseApi.list({ page: 1, limit: 100, active: true }).then((r) => setCourses(r.data)),
      academyApi.listEmployees({ page: 1, limit: 100 }).then((r) => setEmployees(r.data))
    ]);
  }, []);

  useEffect(() => { void load(); }, [page, status, categoryId, courseId, employeeId, month, search]);

  const cancel = async () => {
    if (!toCancel) return;
    try {
      await courseAssignmentApi.cancel(toCancel.id);
      setToCancel(null);
      await load();
    } catch (cancelError) {
      setError(getErrorMessage(cancelError, "Annullamento non completato"));
    }
  };

  const columns = useMemo<TableColumn<CourseAssignment>[]>(() => [
    { header: "Dipendente", cell: (row) => getFullName(row.employee.firstName, row.employee.lastName) },
    { header: "Corso", cell: (row) => row.course.title },
    { header: "Categoria", cell: (row) => row.course.category.name },
    { header: "Scadenza", cell: (row) => formatDate(row.dueDate) },
    { header: "Stato", cell: (row) => <Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge> },
    { header: "Completato", cell: (row) => row.completedAt ? formatDate(row.completedAt) : "-" },
    { header: "Azioni", cell: (row) => <div className="table-actions"><Link to={`/academy/assignments/${row.id}`}>Dettaglio</Link><ButtonLink to={`/academy/assignments/${row.id}/edit`} variant="secondary">Modifica</ButtonLink><Button variant="danger" disabled={row.status === "COMPLETED" || row.status === "CANCELLED"} onClick={() => setToCancel(row)}>Annulla</Button></div> }
  ], []);

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Academy</span><h1>Assegnazioni</h1></div><ButtonLink to="/academy/assignments/new">Nuova assegnazione</ButtonLink></div>
      <Card>
        <div className="toolbar toolbar--wrap">
          <SearchBar value={search} onChange={setSearch} placeholder="Cerca corso" />
          <Select label="Dipendente" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} options={[{ label: "Tutti", value: "" }, ...employees.map((e) => ({ label: getFullName(e.firstName, e.lastName), value: e.id }))]} />
          <Select label="Corso" value={courseId} onChange={(e) => setCourseId(e.target.value)} options={[{ label: "Tutti", value: "" }, ...courses.map((c) => ({ label: c.title, value: c.id }))]} />
          <Select label="Categoria" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} options={[{ label: "Tutte", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} />
          <Select label="Stato" value={status} onChange={(e) => setStatus(e.target.value as AssignmentStatus | "")} options={[{ label: "Tutti", value: "" }, { label: "Assegnato", value: "ASSIGNED" }, { label: "Completato", value: "COMPLETED" }, { label: "Scaduto", value: "EXPIRED" }, { label: "Annullato", value: "CANCELLED" }]} />
          <label className="field"><span className="field__label">Mese</span><input className="field__control" type="month" value={month} onChange={(e) => setMonth(e.target.value)} /></label>
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? <Loader /> : <><Table columns={columns} data={assignments} getRowId={(row) => row.id} emptyMessage="Nessuna assegnazione trovata" /><Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} /></>}
      </Card>
      <ConfirmDialog isOpen={Boolean(toCancel)} title="Annulla assegnazione" message="L'annullamento e logico e preserva i dati storici." confirmLabel="Annulla" onCancel={() => setToCancel(null)} onConfirm={cancel} />
    </div>
  );
};

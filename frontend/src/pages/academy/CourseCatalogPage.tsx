import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categoryApi } from "../../api/categoryApi";
import { courseApi } from "../../api/courseApi";
import { Alert, Badge, Button, ButtonLink, Card, ConfirmDialog, Loader, Pagination, SearchBar, Select, Table, TableColumn } from "../../components/ui";
import { PaginationMeta } from "../../types/api";
import { Category, Course } from "../../types/academy";
import { courseMandatoryLabel, courseStateLabel } from "../../utils/academyLabels";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";

const defaultMeta: PaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const CourseCatalogPage = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [active, setActive] = useState("");
  const [mandatory, setMandatory] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);

  const loadCourses = async () => {
    try {
      setIsLoading(true);
      const result = await courseApi.list({
        page,
        limit: meta.limit,
        search: search || undefined,
        categoryId: categoryId || undefined,
        active: active === "" ? undefined : active === "true",
        mandatory: mandatory === "" ? undefined : mandatory === "true",
        sortBy: "createdAt",
        sortOrder: "desc"
      });
      setCourses(result.data);
      setMeta(result.meta);
      setError(null);
    } catch (listError) {
      setError(getErrorMessage(listError, "Catalogo non disponibile"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void categoryApi.list().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    void loadCourses();
  }, [page, search, categoryId, active, mandatory]);

  const toggleActive = async (course: Course) => {
    try {
      course.active ? await courseApi.deactivate(course.id) : await courseApi.activate(course.id);
      await loadCourses();
    } catch (toggleError) {
      setError(getErrorMessage(toggleError, "Operazione non completata"));
    }
  };

  const deleteCourse = async () => {
    if (!courseToDelete) return;
    try {
      await courseApi.remove(courseToDelete.id);
      setCourseToDelete(null);
      await loadCourses();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "Eliminazione non completata"));
    }
  };

  const columns = useMemo<TableColumn<Course>[]>(() => [
    { header: "Titolo", cell: (course) => <Link to={`/academy/courses/${course.id}`}>{course.title}</Link> },
    { header: "Categoria", cell: (course) => course.category.name },
    { header: "Durata", cell: (course) => `${course.durationHours} ore` },
    { header: "Tipo", cell: (course) => <Badge>{courseMandatoryLabel(course)}</Badge> },
    { header: "Stato", cell: (course) => <Badge tone={course.active ? "success" : "warning"}>{courseStateLabel(course)}</Badge> },
    { header: "Creato il", cell: (course) => formatDate(course.createdAt) },
    {
      header: "Azioni",
      cell: (course) => (
        <div className="table-actions">
          <ButtonLink to={`/academy/courses/${course.id}/edit`} variant="secondary">Modifica</ButtonLink>
          <Button variant="secondary" onClick={() => toggleActive(course)}>{course.active ? "Disattiva" : "Attiva"}</Button>
          <Button variant="danger" onClick={() => setCourseToDelete(course)}>Elimina</Button>
        </div>
      )
    }
  ], []);

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><span className="eyebrow">Academy</span><h1>Catalogo corsi</h1></div>
        <ButtonLink to="/academy/courses/new">Nuovo corso</ButtonLink>
      </div>
      <Card>
        <div className="toolbar toolbar--wrap">
          <SearchBar value={search} onChange={setSearch} placeholder="Cerca titolo" />
          <Select label="Categoria" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} options={[{ label: "Tutte", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} />
          <Select label="Stato" value={active} onChange={(e) => setActive(e.target.value)} options={[{ label: "Tutti", value: "" }, { label: "Attivi", value: "true" }, { label: "Non attivi", value: "false" }]} />
          <Select label="Obbligo" value={mandatory} onChange={(e) => setMandatory(e.target.value)} options={[{ label: "Tutti", value: "" }, { label: "Obbligatori", value: "true" }, { label: "Facoltativi", value: "false" }]} />
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? <Loader /> : <><Table columns={columns} data={courses} getRowId={(course) => course.id} emptyMessage="Nessun corso trovato" /><Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} /></>}
      </Card>
      <ConfirmDialog isOpen={Boolean(courseToDelete)} title="Elimina corso" message="Se il corso ha assegnazioni, il backend blocchera l'eliminazione e proporra la disattivazione." confirmLabel="Elimina" onCancel={() => setCourseToDelete(null)} onConfirm={deleteCourse} />
    </div>
  );
};

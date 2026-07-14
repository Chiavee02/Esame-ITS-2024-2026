import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categoryApi } from "../../api/categoryApi";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import {
  Alert,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  Loader,
  Pagination,
  SearchBar,
  Select,
  Table,
  TableColumn
} from "../../components/ui";
import { PaginationMeta } from "../../types/api";
import { AssignmentStatus, Category, CourseAssignment } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";
import { statusLabel, statusTone } from "../../utils/academyLabels";

type EmployeeAssignmentsPageProps = {
  mode?: "all" | "deadlines" | "completed";
};

const defaultMeta: PaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const EmployeeAssignmentsPage = ({ mode = "all" }: EmployeeAssignmentsPageProps) => {
  const [assignments, setAssignments] = useState<CourseAssignment[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<AssignmentStatus | "">(
    mode === "completed" ? "COMPLETED" : ""
  );
  const [categoryId, setCategoryId] = useState("");
  const [search, setSearch] = useState("");
  const [dueFrom, setDueFrom] = useState("");
  const [dueTo, setDueTo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [assignmentToComplete, setAssignmentToComplete] = useState<CourseAssignment | null>(null);

  const loadAssignments = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await courseAssignmentApi.list({
        page,
        limit: meta.limit,
        status: mode === "completed" ? "COMPLETED" : status || undefined,
        categoryId: categoryId || undefined,
        search: search || undefined,
        dueFrom: mode === "deadlines" ? dueFrom || undefined : dueFrom || undefined,
        dueTo: dueTo || undefined,
        sortBy: "dueDate",
        sortOrder: "asc"
      });
      const filtered =
        mode === "deadlines"
          ? result.data.filter((item) => item.status !== "COMPLETED" && item.status !== "CANCELLED")
          : result.data;
      setAssignments(filtered);
      setMeta(result.meta);
    } catch (listError) {
      setError(getErrorMessage(listError, "Assegnazioni non disponibili"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void categoryApi.list().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    void loadAssignments();
  }, [page, status, categoryId, search, dueFrom, dueTo, mode]);

  const columns = useMemo<TableColumn<CourseAssignment>[]>(
    () => [
      { header: "Corso", cell: (row) => <Link to={`/assignments/${row.id}`}>{row.course.title}</Link> },
      { header: "Categoria", cell: (row) => row.course.category.name },
      { header: "Durata", cell: (row) => `${row.course.durationHours} ore` },
      { header: "Obbligo", cell: (row) => (row.course.mandatory ? "Si" : "No") },
      { header: "Scadenza", cell: (row) => formatDate(row.dueDate) },
      {
        header: "Stato",
        cell: (row) => <Badge tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>
      },
      {
        header: "Azioni",
        cell: (row) => (
          <div className="table-actions">
            <Link to={`/assignments/${row.id}`}>Dettaglio</Link>
            {row.status !== "COMPLETED" && row.status !== "CANCELLED" ? (
              <Button variant="secondary" onClick={() => setAssignmentToComplete(row)}>
                Completa
              </Button>
            ) : null}
          </div>
        )
      }
    ],
    []
  );

  const completeAssignment = async () => {
    if (!assignmentToComplete) return;
    try {
      await courseAssignmentApi.complete(assignmentToComplete.id);
      setAssignmentToComplete(null);
      await loadAssignments();
    } catch (completeError) {
      setError(getErrorMessage(completeError, "Completamento non riuscito"));
    }
  };

  const title =
    mode === "completed" ? "Corsi completati" : mode === "deadlines" ? "Scadenze" : "I miei corsi";

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Area dipendente</span>
          <h1>{title}</h1>
        </div>
      </div>
      <Card>
        <div className="toolbar toolbar--wrap">
          <SearchBar value={search} onChange={setSearch} placeholder="Cerca corso" />
          {mode !== "completed" ? (
            <Select
              label="Stato"
              value={status}
              onChange={(event) => setStatus(event.target.value as AssignmentStatus | "")}
              options={[
                { label: "Tutti", value: "" },
                { label: "Assegnato", value: "ASSIGNED" },
                { label: "Completato", value: "COMPLETED" },
                { label: "Scaduto", value: "EXPIRED" },
                { label: "Annullato", value: "CANCELLED" }
              ]}
            />
          ) : null}
          <Select
            label="Categoria"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            options={[{ label: "Tutte", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]}
          />
          <label className="field">
            <span className="field__label">Scadenza da</span>
            <input className="field__control" type="date" value={dueFrom} onChange={(event) => setDueFrom(event.target.value)} />
          </label>
          <label className="field">
            <span className="field__label">Scadenza a</span>
            <input className="field__control" type="date" value={dueTo} onChange={(event) => setDueTo(event.target.value)} />
          </label>
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <Table columns={columns} data={assignments} getRowId={(row) => row.id} emptyMessage="Nessuna assegnazione trovata" />
            <Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} />
          </>
        )}
      </Card>
      <ConfirmDialog
        isOpen={Boolean(assignmentToComplete)}
        title="Segna come completato"
        message="Confermi di aver completato questo corso?"
        confirmLabel="Completa"
        onCancel={() => setAssignmentToComplete(null)}
        onConfirm={completeAssignment}
      />
    </div>
  );
};

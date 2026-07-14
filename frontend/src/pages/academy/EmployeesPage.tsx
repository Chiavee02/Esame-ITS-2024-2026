import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { academyApi } from "../../api/academyApi";
import { Alert, ButtonLink, Card, Loader, Pagination, SearchBar, Table, TableColumn } from "../../components/ui";
import { PaginationMeta } from "../../types/api";
import { EmployeeWithStats } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

const defaultMeta: PaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const EmployeesPage = () => {
  const [employees, setEmployees] = useState<EmployeeWithStats[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const result = await academyApi.listEmployees({ page, limit: meta.limit, search: search || undefined });
        setEmployees(result.data);
        setMeta(result.meta);
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Dipendenti non disponibili"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [page, search]);

  const columns = useMemo<TableColumn<EmployeeWithStats>[]>(() => [
    { header: "Nome", cell: (row) => getFullName(row.firstName, row.lastName) },
    { header: "Email", cell: (row) => row.email },
    { header: "Registrazione", cell: (row) => formatDate(row.createdAt) },
    { header: "Assegnati", cell: (row) => row.assignedCount },
    { header: "Completati", cell: (row) => row.completedCount },
    { header: "Azioni", cell: (row) => <Link to={`/academy/assignments/new?employeeId=${row.id}`}>Assegna corso</Link> }
  ], []);

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Academy</span><h1>Dipendenti</h1></div></div>
      <Card>
        <div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Cerca dipendente" /></div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? <Loader /> : <><Table columns={columns} data={employees} getRowId={(row) => row.id} emptyMessage="Nessun dipendente trovato" /><Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} /></>}
      </Card>
    </div>
  );
};

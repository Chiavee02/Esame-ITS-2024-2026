import { useEffect, useMemo, useState } from "react";
import { academyApi } from "../../api/academyApi";
import { Alert, ButtonLink, Card, Loader, Pagination, SearchBar, Table, TableColumn } from "../../components/ui";
import { PaginationMeta } from "../../types/api";
import { User } from "../../types/auth";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

const defaultMeta: PaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 };

export const ReferentsPage = () => {
  const [referents, setReferents] = useState<User[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const result = await academyApi.listReferents({ page, limit: meta.limit, search: search || undefined });
        setReferents(result.data);
        setMeta(result.meta);
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Referenti non disponibili"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [page, search]);

  const columns = useMemo<TableColumn<User>[]>(() => [
    { header: "Nome", cell: (row) => getFullName(row.firstName, row.lastName) },
    { header: "Email", cell: (row) => row.email },
    { header: "Creato il", cell: (row) => formatDate(row.createdAt) }
  ], []);

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Academy</span><h1>Referenti Academy</h1></div><ButtonLink to="/academy/referents/new">Nuovo referente</ButtonLink></div>
      <Card>
        <div className="toolbar"><SearchBar value={search} onChange={setSearch} placeholder="Cerca referente" /></div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? <Loader /> : <><Table columns={columns} data={referents} getRowId={(row) => row.id} emptyMessage="Nessun referente trovato" /><Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={setPage} /></>}
      </Card>
    </div>
  );
};

import { useEffect, useMemo, useState } from "react";
import { adminApi } from "../../api/adminApi";
import {
  Alert,
  Badge,
  ButtonLink,
  Card,
  Loader,
  Pagination,
  SearchBar,
  Table,
  TableColumn
} from "../../components/ui";
import { useDebounce } from "../../hooks/useDebounce";
import { PaginationMeta } from "../../types/api";
import { Role, User } from "../../types/auth";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

type UserDirectoryPageProps = {
  role: Role;
  title: string;
};

const defaultMeta: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1
};

export const UserDirectoryPage = ({ role, title }: UserDirectoryPageProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const debouncedSearch = useDebounce(search);

  const columns = useMemo<TableColumn<User>[]>(
    () => [
      {
        header: "Nome",
        cell: (user) => getFullName(user.firstName, user.lastName)
      },
      {
        header: "Email",
        cell: (user) => user.email
      },
      {
        header: "Ruolo",
        cell: (user) => <Badge tone={user.role === "REFERENTE_ACADEMY" ? "warning" : "neutral"}>{user.role}</Badge>
      },
      {
        header: "Creato il",
        cell: (user) => formatDate(user.createdAt)
      }
    ],
    []
  );

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const loader = role === "REFERENTE_ACADEMY" ? adminApi.listAdmins : adminApi.listUsers;
        const result = await loader({
          page,
          limit: meta.limit,
          search: debouncedSearch || undefined
        });
        setUsers(result.data);
        setMeta(result.meta);
      } catch (listError) {
        setError(getErrorMessage(listError, "Elenco non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };

    void loadUsers();
  }, [debouncedSearch, meta.limit, page, role]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Amministrazione</span>
          <h1>{title}</h1>
        </div>
        {role === "REFERENTE_ACADEMY" ? (
          <ButtonLink to="/admin/admins/new">Nuovo amministratore</ButtonLink>
        ) : null}
      </div>
      <Card>
        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} placeholder="Cerca per nome o email" />
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <Table
              columns={columns}
              data={users}
              getRowId={(user) => user.id}
              emptyMessage="Nessun profilo trovato"
            />
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              onPageChange={(nextPage) => setPage(nextPage)}
            />
          </>
        )}
      </Card>
    </div>
  );
};

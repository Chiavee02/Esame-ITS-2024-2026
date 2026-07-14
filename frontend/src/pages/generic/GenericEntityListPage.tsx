import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { genericEntityApi } from "../../api/genericEntityApi";
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Card,
  ConfirmDialog,
  Loader,
  Pagination,
  SearchBar,
  Select,
  Table,
  TableColumn
} from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { useDebounce } from "../../hooks/useDebounce";
import { PaginationMeta } from "../../types/api";
import { GenericEntity, GenericStatus } from "../../types/genericEntity";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";

const defaultMeta: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1
};

const statusTone = (status: GenericStatus) => {
  if (status === "ACTIVE") {
    return "success";
  }

  if (status === "ARCHIVED") {
    return "warning";
  }

  return "neutral";
};

export const GenericEntityListPage = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState<GenericEntity[]>([]);
  const [meta, setMeta] = useState(defaultMeta);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<GenericStatus | "">("");
  const [sortBy, setSortBy] = useState<"title" | "status" | "createdAt" | "updatedAt">(
    "createdAt"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [recordToDelete, setRecordToDelete] = useState<GenericEntity | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const debouncedSearch = useDebounce(search);
  const isAdmin = user?.role === "REFERENTE_ACADEMY";

  const loadRecords = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const result = await genericEntityApi.list({
        page,
        limit: meta.limit,
        search: debouncedSearch || undefined,
        status: status || undefined,
        sortBy,
        sortOrder,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      setRecords(result.data);
      setMeta(result.meta);
    } catch (listError) {
      setError(getErrorMessage(listError, "Record non disponibili"));
    } finally {
      setIsLoading(false);
    }
  };

  const columns = useMemo<TableColumn<GenericEntity>[]>(
    () => [
      {
        header: "Titolo",
        cell: (record) => <Link to={`/records/${record.id}`}>{record.title}</Link>
      },
      {
        header: "Stato",
        cell: (record) => <Badge tone={statusTone(record.status)}>{record.status}</Badge>
      },
      {
        header: "Creato il",
        cell: (record) => formatDate(record.createdAt)
      },
      {
        header: "Azioni",
        width: "220px",
        cell: (record) => (
          <div className="table-actions">
            <ButtonLink to={`/records/${record.id}`} variant="ghost">
              Apri
            </ButtonLink>
            {isAdmin ? (
              <>
                <ButtonLink to={`/records/${record.id}/edit`} variant="secondary">
                  Modifica
                </ButtonLink>
                <Button variant="danger" onClick={() => setRecordToDelete(record)}>
                  Elimina
                </Button>
              </>
            ) : null}
          </div>
        )
      }
    ],
    [isAdmin]
  );

  useEffect(() => {
    void loadRecords();
  }, [debouncedSearch, endDate, meta.limit, page, sortBy, sortOrder, status, startDate]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, endDate, sortBy, sortOrder, status, startDate]);

  const deleteRecord = async () => {
    if (!recordToDelete) {
      return;
    }

    try {
      setIsDeleting(true);
      await genericEntityApi.delete(recordToDelete.id);
      setRecordToDelete(null);
      await loadRecords();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "Eliminazione non completata"));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CRUD generico</span>
          <h1>Record generici</h1>
        </div>
        {isAdmin ? (
          <ButtonLink to="/records/new">Nuovo record</ButtonLink>
        ) : null}
      </div>
      <Card>
        <div className="toolbar toolbar--wrap">
          <SearchBar value={search} onChange={setSearch} placeholder="Cerca nei record" />
          <Select
            label="Stato"
            value={status}
            onChange={(event) => setStatus(event.target.value as GenericStatus | "")}
            options={[
              { label: "Tutti", value: "" },
              { label: "Attivo", value: "ACTIVE" },
              { label: "Inattivo", value: "INACTIVE" },
              { label: "Archiviato", value: "ARCHIVED" }
            ]}
          />
          <Select
            label="Ordina per"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as "title" | "status" | "createdAt" | "updatedAt")
            }
            options={[
              { label: "Creazione", value: "createdAt" },
              { label: "Aggiornamento", value: "updatedAt" },
              { label: "Titolo", value: "title" },
              { label: "Stato", value: "status" }
            ]}
          />
          <Select
            label="Direzione"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as "asc" | "desc")}
            options={[
              { label: "Decrescente", value: "desc" },
              { label: "Crescente", value: "asc" }
            ]}
          />
          <label className="field">
            <span className="field__label">Da</span>
            <input
              className="field__control"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">A</span>
            <input
              className="field__control"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <Table
              columns={columns}
              data={records}
              getRowId={(record) => record.id}
              emptyMessage="Nessun record generico trovato"
            />
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              onPageChange={(nextPage) => setPage(nextPage)}
            />
          </>
        )}
      </Card>
      <ConfirmDialog
        isOpen={Boolean(recordToDelete)}
        title="Elimina record"
        message="Questa operazione non può essere annullata."
        confirmLabel="Elimina"
        isLoading={isDeleting}
        onCancel={() => setRecordToDelete(null)}
        onConfirm={deleteRecord}
      />
    </div>
  );
};

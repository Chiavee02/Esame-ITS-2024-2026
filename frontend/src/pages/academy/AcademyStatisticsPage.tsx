import { useEffect, useState } from "react";
import { academyApi } from "../../api/academyApi";
import { categoryApi } from "../../api/categoryApi";
import { statisticsApi } from "../../api/statisticsApi";
import { Alert, Card, Loader, Select, Table, TableColumn } from "../../components/ui";
import { AcademyStatisticRow, AcademyStatistics, Category, EmployeeWithStats } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { getFullName } from "../../utils/format";

export const AcademyStatisticsPage = () => {
  const [statistics, setStatistics] = useState<AcademyStatistics | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [employees, setEmployees] = useState<EmployeeWithStats[]>([]);
  const [month, setMonth] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    void Promise.all([
      categoryApi.list().then(setCategories),
      academyApi.listEmployees({ page: 1, limit: 100 }).then((r) => setEmployees(r.data))
    ]);
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setStatistics(await statisticsApi.academy({ month: month || undefined, categoryId: categoryId || undefined, employeeId: employeeId || undefined }));
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Statistiche non disponibili"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [month, categoryId, employeeId]);

  const columns: TableColumn<AcademyStatisticRow>[] = [
    { header: "Mese", cell: (row) => row.month },
    { header: "Categoria", cell: (row) => row.category },
    { header: "Assegnazioni", cell: (row) => row.assignedCount },
    { header: "Completamenti", cell: (row) => row.completedCount },
    { header: "% completamento", cell: (row) => `${row.completionPercentage}%` }
  ];

  const summary = statistics?.summary;

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Academy</span><h1>Statistiche</h1></div></div>
      <div className="stats-grid">
        <Card><span className="stat__label">Assegnazioni</span><strong className="stat__value">{summary?.totalAssignments ?? 0}</strong></Card>
        <Card><span className="stat__label">Completamenti</span><strong className="stat__value">{summary?.completedAssignments ?? 0}</strong></Card>
        <Card><span className="stat__label">Completamento</span><strong className="stat__value">{summary?.completionPercentage ?? 0}%</strong></Card>
        <Card><span className="stat__label">Scadute</span><strong className="stat__value">{summary?.expiredAssignments ?? 0}</strong></Card>
      </div>
      <Card>
        <div className="toolbar toolbar--wrap">
          <label className="field"><span className="field__label">Mese</span><input className="field__control" type="month" value={month} onChange={(e) => setMonth(e.target.value)} /></label>
          <Select label="Categoria" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} options={[{ label: "Tutte", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} />
          <Select label="Dipendente" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} options={[{ label: "Tutti", value: "" }, ...employees.map((e) => ({ label: getFullName(e.firstName, e.lastName), value: e.id }))]} />
        </div>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? <Loader /> : <Table columns={columns} data={statistics?.items ?? []} getRowId={(row) => `${row.month}-${row.categoryId}`} emptyMessage="Nessuna statistica trovata" />}
      </Card>
    </div>
  );
};

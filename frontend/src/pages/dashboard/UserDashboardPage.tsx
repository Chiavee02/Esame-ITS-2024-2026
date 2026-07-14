import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { Alert, Card, Loader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { CourseAssignment } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

export const UserDashboardPage = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<CourseAssignment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await courseAssignmentApi.list({ page: 1, limit: 100, sortBy: "dueDate", sortOrder: "asc" });
        setAssignments(result.data);
      } catch (dashboardError) {
        setError(getErrorMessage(dashboardError, "Dashboard non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, []);

  const stats = useMemo(() => {
    const completed = assignments.filter((item) => item.status === "COMPLETED").length;
    const expired = assignments.filter((item) => item.status === "EXPIRED").length;
    const cancelled = assignments.filter((item) => item.status === "CANCELLED").length;
    return {
      total: assignments.length,
      completed,
      todo: assignments.length - completed - cancelled,
      expired
    };
  }, [assignments]);

  const upcoming = assignments
    .filter((item) => item.status !== "COMPLETED" && item.status !== "CANCELLED")
    .slice(0, 5);

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dashboard dipendente</span>
          <h1>{user ? getFullName(user.firstName, user.lastName) : "Dipendente"}</h1>
          <p>Riepilogo dei percorsi formativi assegnati.</p>
        </div>
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      <div className="stats-grid">
        <Card><span className="stat__label">Assegnati</span><strong className="stat__value">{stats.total}</strong></Card>
        <Card><span className="stat__label">Completati</span><strong className="stat__value">{stats.completed}</strong></Card>
        <Card><span className="stat__label">Da completare</span><strong className="stat__value">{stats.todo}</strong></Card>
        <Card><span className="stat__label">Scaduti</span><strong className="stat__value">{stats.expired}</strong></Card>
      </div>
      <Card title="Prossime scadenze">
        {upcoming.length > 0 ? upcoming.map((item) => (
          <p key={item.id}><Link to={`/assignments/${item.id}`}>{item.course.title}</Link> - {formatDate(item.dueDate)}</p>
        )) : <p>Nessuna scadenza imminente.</p>}
      </Card>
    </div>
  );
};

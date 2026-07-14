import { useEffect, useState } from "react";
import { ButtonLink, Card, Loader, Alert } from "../../components/ui";
import { statisticsApi } from "../../api/statisticsApi";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { AcademyStatistics, CourseAssignment } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";
import { statusLabel } from "../../utils/academyLabels";

export const AcademyDashboardPage = () => {
  const [statistics, setStatistics] = useState<AcademyStatistics | null>(null);
  const [recent, setRecent] = useState<CourseAssignment[]>([]);
  const [upcoming, setUpcoming] = useState<CourseAssignment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [stats, recentRows, upcomingRows] = await Promise.all([
          statisticsApi.academy({}),
          courseAssignmentApi.list({ page: 1, limit: 5, sortBy: "assignedAt", sortOrder: "desc" }),
          courseAssignmentApi.list({ page: 1, limit: 5, sortBy: "dueDate", sortOrder: "asc", status: "ASSIGNED" })
        ]);
        setStatistics(stats);
        setRecent(recentRows.data);
        setUpcoming(upcomingRows.data);
      } catch (dashboardError) {
        setError(getErrorMessage(dashboardError, "Dashboard non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, []);

  if (isLoading) return <Loader />;

  const summary = statistics?.summary;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Referente Academy</span>
          <h1>Dashboard Academy</h1>
        </div>
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      <div className="stats-grid">
        <Card><span className="stat__label">Dipendenti</span><strong className="stat__value">{summary?.employees ?? 0}</strong></Card>
        <Card><span className="stat__label">Corsi attivi</span><strong className="stat__value">{summary?.activeCourses ?? 0}</strong></Card>
        <Card><span className="stat__label">Assegnazioni</span><strong className="stat__value">{summary?.totalAssignments ?? 0}</strong></Card>
        <Card><span className="stat__label">Completate</span><strong className="stat__value">{summary?.completedAssignments ?? 0}</strong></Card>
        <Card><span className="stat__label">Scadute</span><strong className="stat__value">{summary?.expiredAssignments ?? 0}</strong></Card>
        <Card><span className="stat__label">Completamento</span><strong className="stat__value">{summary?.completionPercentage ?? 0}%</strong></Card>
      </div>
      <Card title="Collegamenti rapidi">
        <div className="action-row">
          <ButtonLink to="/academy/courses/new">Nuovo corso</ButtonLink>
          <ButtonLink to="/academy/assignments/new" variant="secondary">Nuova assegnazione</ButtonLink>
          <ButtonLink to="/academy/statistics" variant="secondary">Statistiche</ButtonLink>
        </div>
      </Card>
      <div className="stats-grid">
        <Card title="Assegnazioni recenti">
          {recent.map((item) => (
            <p key={item.id}>{item.employee.firstName} {item.employee.lastName} - {item.course.title} ({statusLabel(item.status)})</p>
          ))}
        </Card>
        <Card title="Prossime scadenze">
          {upcoming.map((item) => (
            <p key={item.id}>{formatDate(item.dueDate)} - {item.employee.firstName} {item.employee.lastName}</p>
          ))}
        </Card>
      </div>
    </div>
  );
};

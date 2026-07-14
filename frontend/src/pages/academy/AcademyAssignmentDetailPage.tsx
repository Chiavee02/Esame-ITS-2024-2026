import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { Alert, Badge, Button, ButtonLink, Card, ConfirmDialog, Loader } from "../../components/ui";
import { CourseAssignment } from "../../types/academy";
import { statusLabel, statusTone } from "../../utils/academyLabels";
import { getErrorMessage } from "../../utils/errors";
import { formatDate, getFullName } from "../../utils/format";

export const AcademyAssignmentDetailPage = () => {
  const { id } = useParams();
  const [assignment, setAssignment] = useState<CourseAssignment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const load = async () => {
    if (!id) return;
    try {
      setAssignment(await courseAssignmentApi.getById(id));
      setError(null);
    } catch (loadError) {
      setError(getErrorMessage(loadError, "Assegnazione non disponibile"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { void load(); }, [id]);

  const cancel = async () => {
    if (!assignment) return;
    try {
      setAssignment(await courseAssignmentApi.cancel(assignment.id));
      setConfirmOpen(false);
    } catch (cancelError) {
      setError(getErrorMessage(cancelError, "Annullamento non completato"));
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><span className="eyebrow">Assegnazione</span><h1>{assignment?.course.title ?? "Dettaglio"}</h1></div>
        <div className="action-row">
          {assignment ? <ButtonLink to={`/academy/assignments/${assignment.id}/edit`} variant="secondary">Modifica</ButtonLink> : null}
          {assignment && assignment.status !== "COMPLETED" && assignment.status !== "CANCELLED" ? <Button variant="danger" onClick={() => setConfirmOpen(true)}>Annulla</Button> : null}
        </div>
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      {assignment ? (
        <Card>
          <dl className="detail-list">
            <div><dt>Dipendente</dt><dd>{getFullName(assignment.employee.firstName, assignment.employee.lastName)}</dd></div>
            <div><dt>Corso</dt><dd>{assignment.course.title}</dd></div>
            <div><dt>Categoria</dt><dd>{assignment.course.category.name}</dd></div>
            <div><dt>Assegnato il</dt><dd>{formatDate(assignment.assignedAt)}</dd></div>
            <div><dt>Scadenza</dt><dd>{formatDate(assignment.dueDate)}</dd></div>
            <div><dt>Stato</dt><dd><Badge tone={statusTone(assignment.status)}>{statusLabel(assignment.status)}</Badge></dd></div>
            <div><dt>Completato il</dt><dd>{assignment.completedAt ? formatDate(assignment.completedAt) : "-"}</dd></div>
            <div><dt>Annullato il</dt><dd>{assignment.cancelledAt ? formatDate(assignment.cancelledAt) : "-"}</dd></div>
          </dl>
        </Card>
      ) : null}
      <ConfirmDialog isOpen={confirmOpen} title="Annulla assegnazione" message="Confermi l'annullamento logico dell'assegnazione?" confirmLabel="Annulla" onCancel={() => setConfirmOpen(false)} onConfirm={cancel} />
    </div>
  );
};

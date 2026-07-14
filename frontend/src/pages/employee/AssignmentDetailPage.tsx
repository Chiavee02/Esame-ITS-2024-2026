import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { courseAssignmentApi } from "../../api/courseAssignmentApi";
import { Alert, Badge, Button, Card, ConfirmDialog, Loader } from "../../components/ui";
import { CourseAssignment } from "../../types/academy";
import { statusLabel, statusTone } from "../../utils/academyLabels";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";

export const AssignmentDetailPage = () => {
  const { id } = useParams();
  const [assignment, setAssignment] = useState<CourseAssignment | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const loadAssignment = async () => {
    if (!id) return;
    try {
      setError(null);
      setAssignment(await courseAssignmentApi.getById(id));
    } catch (detailError) {
      setError(getErrorMessage(detailError, "Assegnazione non disponibile"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadAssignment();
  }, [id]);

  const complete = async () => {
    if (!assignment) return;
    try {
      setAssignment(await courseAssignmentApi.complete(assignment.id));
      setConfirmOpen(false);
    } catch (completeError) {
      setError(getErrorMessage(completeError, "Completamento non riuscito"));
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dettaglio assegnazione</span>
          <h1>{assignment?.course.title ?? "Assegnazione"}</h1>
        </div>
        {assignment && assignment.status !== "COMPLETED" && assignment.status !== "CANCELLED" ? (
          <Button onClick={() => setConfirmOpen(true)}>Segna come completato</Button>
        ) : null}
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      {assignment ? (
        <Card>
          <dl className="detail-list">
            <div><dt>Descrizione</dt><dd>{assignment.course.description}</dd></div>
            <div><dt>Categoria</dt><dd>{assignment.course.category.name}</dd></div>
            <div><dt>Durata</dt><dd>{assignment.course.durationHours} ore</dd></div>
            <div><dt>Obbligatorio</dt><dd>{assignment.course.mandatory ? "Si" : "No"}</dd></div>
            <div><dt>Assegnato il</dt><dd>{formatDate(assignment.assignedAt)}</dd></div>
            <div><dt>Scadenza</dt><dd>{formatDate(assignment.dueDate)}</dd></div>
            <div><dt>Stato</dt><dd><Badge tone={statusTone(assignment.status)}>{statusLabel(assignment.status)}</Badge></dd></div>
            <div><dt>Completato il</dt><dd>{assignment.completedAt ? formatDate(assignment.completedAt) : "Non completato"}</dd></div>
          </dl>
        </Card>
      ) : null}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Conferma completamento"
        message="Vuoi segnare questo corso come completato?"
        confirmLabel="Completa"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={complete}
      />
    </div>
  );
};

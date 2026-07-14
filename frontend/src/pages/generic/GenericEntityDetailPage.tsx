import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { genericEntityApi } from "../../api/genericEntityApi";
import { Alert, Badge, ButtonLink, Card, Loader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { GenericEntity } from "../../types/genericEntity";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";

export const GenericEntityDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [record, setRecord] = useState<GenericEntity | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadRecord = async () => {
      if (!id) {
        return;
      }

      try {
        setError(null);
        setRecord(await genericEntityApi.getById(id));
      } catch (detailError) {
        setError(getErrorMessage(detailError, "Record non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };

    void loadRecord();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dettaglio</span>
          <h1>{record?.title ?? "Record generico"}</h1>
        </div>
        <div className="action-row">
          <ButtonLink to="/records" variant="secondary">
            Torna alla lista
          </ButtonLink>
          {record && user?.role === "REFERENTE_ACADEMY" ? (
            <ButtonLink to={`/records/${record.id}/edit`}>Modifica</ButtonLink>
          ) : null}
        </div>
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      {record ? (
        <Card>
          <dl className="detail-list">
            <div>
              <dt>Stato</dt>
              <dd>
                <Badge>{record.status}</Badge>
              </dd>
            </div>
            <div>
              <dt>Descrizione</dt>
              <dd>{record.description || "Nessuna descrizione"}</dd>
            </div>
            <div>
              <dt>Creato il</dt>
              <dd>{formatDate(record.createdAt)}</dd>
            </div>
            <div>
              <dt>Aggiornato il</dt>
              <dd>{formatDate(record.updatedAt)}</dd>
            </div>
          </dl>
        </Card>
      ) : null}
    </div>
  );
};

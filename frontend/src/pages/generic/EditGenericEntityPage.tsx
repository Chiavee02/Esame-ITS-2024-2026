import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { genericEntityApi } from "../../api/genericEntityApi";
import { Alert, Card, Loader } from "../../components/ui";
import { GenericEntity, GenericEntityFormData } from "../../types/genericEntity";
import { getErrorMessage } from "../../utils/errors";
import { GenericEntityForm } from "./GenericEntityForm";

export const EditGenericEntityPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [record, setRecord] = useState<GenericEntity | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const updateRecord = async (values: GenericEntityFormData) => {
    if (!id) {
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const updatedRecord = await genericEntityApi.update(id, values);
      navigate(`/records/${updatedRecord.id}`);
    } catch (updateError) {
      setError(getErrorMessage(updateError, "Aggiornamento non completato"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CRUD generico</span>
          <h1>Modifica record</h1>
        </div>
      </div>
      <Card>
        {error ? <Alert variant="error" message={error} /> : null}
        {isLoading ? (
          <Loader />
        ) : record ? (
          <GenericEntityForm
            defaultValues={{
              title: record.title,
              description: record.description ?? "",
              status: record.status
            }}
            submitLabel="Salva modifiche"
            isSubmitting={isSubmitting}
            onCancel={() => navigate(`/records/${record.id}`)}
            onSubmit={updateRecord}
          />
        ) : null}
      </Card>
    </div>
  );
};

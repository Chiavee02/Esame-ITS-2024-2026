import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { genericEntityApi } from "../../api/genericEntityApi";
import { Alert, Card } from "../../components/ui";
import { GenericEntityFormData } from "../../types/genericEntity";
import { getErrorMessage } from "../../utils/errors";
import { GenericEntityForm } from "./GenericEntityForm";

export const CreateGenericEntityPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createRecord = async (values: GenericEntityFormData) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const record = await genericEntityApi.create(values);
      navigate(`/records/${record.id}`);
    } catch (createError) {
      setError(getErrorMessage(createError, "Creazione non completata"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CRUD generico</span>
          <h1>Nuovo record</h1>
        </div>
      </div>
      <Card>
        {error ? <Alert variant="error" message={error} /> : null}
        <GenericEntityForm
          submitLabel="Crea record"
          isSubmitting={isSubmitting}
          onCancel={() => navigate("/records")}
          onSubmit={createRecord}
        />
      </Card>
    </div>
  );
};

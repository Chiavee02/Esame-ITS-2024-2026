import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button, Input, Select, Textarea } from "../../components/ui";
import {
  GenericEntityFormValues,
  genericEntityFormSchema
} from "../../schemas/genericEntitySchema";
import { GenericEntityFormData } from "../../types/genericEntity";

type GenericEntityFormProps = {
  defaultValues?: GenericEntityFormData;
  submitLabel: string;
  isSubmitting?: boolean;
  onCancel: () => void;
  onSubmit: (values: GenericEntityFormData) => Promise<void>;
};

export const GenericEntityForm = ({
  defaultValues,
  isSubmitting = false,
  onCancel,
  onSubmit,
  submitLabel
}: GenericEntityFormProps) => {
  const {
    formState: { errors },
    handleSubmit,
    register
  } = useForm<GenericEntityFormValues>({
    resolver: zodResolver(genericEntityFormSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      status: defaultValues?.status ?? "ACTIVE"
    }
  });

  const submitForm = handleSubmit(async (values) => {
    await onSubmit({
      title: values.title,
      description: values.description?.trim() || undefined,
      status: values.status
    });
  });

  return (
    <form className="form" onSubmit={submitForm}>
      <Input label="Titolo" error={errors.title?.message} {...register("title")} />
      <Textarea
        label="Descrizione"
        rows={6}
        error={errors.description?.message}
        {...register("description")}
      />
      <Select
        label="Stato"
        error={errors.status?.message}
        options={[
          { label: "Attivo", value: "ACTIVE" },
          { label: "Inattivo", value: "INACTIVE" },
          { label: "Archiviato", value: "ARCHIVED" }
        ]}
        {...register("status")}
      />
      <div className="form__actions">
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Annulla
        </Button>
      </div>
    </form>
  );
};

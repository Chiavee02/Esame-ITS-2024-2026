import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { categoryApi } from "../../api/categoryApi";
import { courseApi } from "../../api/courseApi";
import { Alert, Button, Card, Input, Loader, Select, Textarea } from "../../components/ui";
import { courseFormSchema, CourseFormValues } from "../../schemas/courseSchema";
import { Category } from "../../types/academy";
import { getErrorMessage } from "../../utils/errors";

export const CourseFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CourseFormValues>({
    resolver: zodResolver(courseFormSchema),
    defaultValues: { title: "", description: "", categoryId: "", durationHours: 1, mandatory: false, active: true }
  });

  useEffect(() => {
    void categoryApi.list().then(setCategories);
  }, []);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const course = await courseApi.getById(id);
        reset({
          title: course.title,
          description: course.description,
          categoryId: course.categoryId,
          durationHours: course.durationHours,
          mandatory: course.mandatory,
          active: course.active
        });
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Corso non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id, reset]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      setError(null);
      const saved = id ? await courseApi.update(id, values) : await courseApi.create(values);
      navigate(`/academy/courses/${saved.id}/edit`);
    } catch (saveError) {
      setError(getErrorMessage(saveError, "Salvataggio non completato"));
    }
  });

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><span className="eyebrow">Catalogo</span><h1>{id ? "Modifica corso" : "Nuovo corso"}</h1></div>
      </div>
      <Card>
        <form className="form" onSubmit={onSubmit}>
          {error ? <Alert variant="error" message={error} /> : null}
          <Input label="Titolo" error={errors.title?.message} {...register("title")} />
          <Textarea label="Descrizione" rows={5} error={errors.description?.message} {...register("description")} />
          <Select label="Categoria" error={errors.categoryId?.message} options={[{ label: "Seleziona", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} {...register("categoryId")} />
          <Input label="Durata in ore" type="number" min={1} error={errors.durationHours?.message} {...register("durationHours", { valueAsNumber: true })} />
          <label className="field"><span className="field__label">Obbligatorio</span><input type="checkbox" {...register("mandatory")} /></label>
          <label className="field"><span className="field__label">Attivo</span><input type="checkbox" {...register("active")} /></label>
          <div className="form__actions">
            <Button type="submit" isLoading={isSubmitting}>Salva</Button>
            <Button variant="secondary" onClick={() => navigate("/academy/courses")}>Torna al catalogo</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

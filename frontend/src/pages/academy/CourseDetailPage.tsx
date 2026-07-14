import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { courseApi } from "../../api/courseApi";
import { Alert, Badge, ButtonLink, Card, Loader } from "../../components/ui";
import { Course } from "../../types/academy";
import { courseMandatoryLabel, courseStateLabel } from "../../utils/academyLabels";
import { getErrorMessage } from "../../utils/errors";
import { formatDate } from "../../utils/format";

export const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        setCourse(await courseApi.getById(id));
      } catch (loadError) {
        setError(getErrorMessage(loadError, "Corso non disponibile"));
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id]);

  if (isLoading) return <Loader />;

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><span className="eyebrow">Catalogo</span><h1>{course?.title ?? "Corso"}</h1></div>
        {course ? <ButtonLink to={`/academy/courses/${course.id}/edit`}>Modifica</ButtonLink> : null}
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      {course ? (
        <Card>
          <dl className="detail-list">
            <div><dt>Descrizione</dt><dd>{course.description}</dd></div>
            <div><dt>Categoria</dt><dd>{course.category.name}</dd></div>
            <div><dt>Durata</dt><dd>{course.durationHours} ore</dd></div>
            <div><dt>Tipo</dt><dd><Badge>{courseMandatoryLabel(course)}</Badge></dd></div>
            <div><dt>Stato</dt><dd><Badge tone={course.active ? "success" : "warning"}>{courseStateLabel(course)}</Badge></dd></div>
            <div><dt>Assegnazioni</dt><dd>{course._count?.assignments ?? 0}</dd></div>
            <div><dt>Creato il</dt><dd>{formatDate(course.createdAt)}</dd></div>
          </dl>
        </Card>
      ) : null}
    </div>
  );
};

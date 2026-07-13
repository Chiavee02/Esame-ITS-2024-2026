import { ButtonLink, Card } from "../components/ui";

export const NotFoundPage = () => (
  <Card title="Pagina non trovata">
    <p>La risorsa richiesta non esiste o non è più disponibile.</p>
    <ButtonLink to="/" variant="secondary">
      Torna alla pagina iniziale
    </ButtonLink>
  </Card>
);

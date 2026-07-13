import { ButtonLink, Card } from "../components/ui";

export const UnauthorizedPage = () => (
  <Card title="Accesso non autorizzato">
    <p>Il profilo corrente non dispone dei permessi necessari.</p>
    <ButtonLink to="/" variant="secondary">
      Torna alla pagina iniziale
    </ButtonLink>
  </Card>
);

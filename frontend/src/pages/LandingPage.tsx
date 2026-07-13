import { ButtonLink, Card } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export const LandingPage = () => {
  const { user } = useAuth();
  const dashboardPath = user?.role === "ADMIN" ? "/admin/dashboard" : "/dashboard";

  return (
    <div className="hero">
      <div className="hero__content">
        <span className="eyebrow">Template ITS</span>
        <h1>Base applicativa CRUD</h1>
        <p>
          Architettura full stack modulare con autenticazione, ruoli, API documentate e interfaccia
          amministrativa neutra.
        </p>
        <div className="hero__actions">
          {user ? (
            <ButtonLink to={dashboardPath}>Vai alla dashboard</ButtonLink>
          ) : (
            <>
              <ButtonLink to="/login">Accesso utente</ButtonLink>
              <ButtonLink to="/admin/login" variant="secondary">
                Accesso admin
              </ButtonLink>
            </>
          )}
        </div>
      </div>
      <Card className="hero__panel">
        <div className="metric-grid">
          <div>
            <strong>USER</strong>
            <span>Area riservata</span>
          </div>
          <div>
            <strong>ADMIN</strong>
            <span>Gestione accessi</span>
          </div>
          <div>
            <strong>CRUD</strong>
            <span>Record generici</span>
          </div>
          <div>
            <strong>API</strong>
            <span>Swagger pronto</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

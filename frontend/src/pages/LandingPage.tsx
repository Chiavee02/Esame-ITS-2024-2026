import { ButtonLink } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export const LandingPage = () => {
  const { user } = useAuth();
  const dashboardPath = user?.role === "REFERENTE_ACADEMY" ? "/academy/dashboard" : "/dashboard";

  return (
    <div className="hero">
      <div className="hero__content">
        <h1>Academy Aziendale</h1>
        <p>
          Gestione dei percorsi formativi interni.
        </p>
        <div className="hero__actions">
          {user ? (
            <ButtonLink to={dashboardPath}>Vai alla dashboard</ButtonLink>
          ) : (
            <>
              <ButtonLink to="/login">Accesso dipendente</ButtonLink>
              <ButtonLink to="/academy/login" variant="secondary">
                Accesso referente Academy
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

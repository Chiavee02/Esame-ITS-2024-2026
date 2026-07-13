import { useEffect, useState } from "react";
import { adminApi, AdminOverview } from "../../api/adminApi";
import { Alert, Button, ButtonLink, Card, Loader } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../utils/errors";
import { getFullName } from "../../utils/format";

export const AdminDashboardPage = () => {
  const { logout, user } = useAuth();
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadOverview = async () => {
      try {
        setError(null);
        setOverview(await adminApi.overview());
      } catch (overviewError) {
        setError(getErrorMessage(overviewError, "Statistiche non disponibili"));
      } finally {
        setIsLoading(false);
      }
    };

    void loadOverview();
  }, []);

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dashboard ADMIN</span>
          <h1>{user ? getFullName(user.firstName, user.lastName) : "Amministratore"}</h1>
          <p>Area amministrativa del template.</p>
        </div>
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </div>
      {error ? <Alert variant="error" message={error} /> : null}
      {isLoading ? (
        <Loader />
      ) : (
        <div className="stats-grid">
          <Card>
            <span className="stat__label">Utenti</span>
            <strong className="stat__value">{overview?.usersCount ?? 0}</strong>
          </Card>
          <Card>
            <span className="stat__label">Amministratori</span>
            <strong className="stat__value">{overview?.adminsCount ?? 0}</strong>
          </Card>
          <Card>
            <span className="stat__label">Statistiche</span>
            <strong className="stat__value">--</strong>
          </Card>
        </div>
      )}
      <Card title="Menu amministrativo">
        <div className="action-row">
          <ButtonLink to="/admin/users" variant="secondary">
            Gestione utenti
          </ButtonLink>
          <ButtonLink to="/admin/admins" variant="secondary">
            Gestione amministratori
          </ButtonLink>
          <ButtonLink to="/records" variant="secondary">
            Record generici
          </ButtonLink>
        </div>
      </Card>
      <Card>
        <div className="placeholder-area">Area statistiche placeholder.</div>
      </Card>
    </div>
  );
};

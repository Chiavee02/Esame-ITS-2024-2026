import { Button, Card } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { getFullName } from "../../utils/format";

export const UserDashboardPage = () => {
  const { logout, user } = useAuth();

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Dashboard USER</span>
          <h1>{user ? getFullName(user.firstName, user.lastName) : "Utente"}</h1>
          <p>Benvenuto nella tua area riservata.</p>
        </div>
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </div>
      <Card>
        <div className="placeholder-area">Le funzionalità della prova verranno aggiunte qui.</div>
      </Card>
    </div>
  );
};

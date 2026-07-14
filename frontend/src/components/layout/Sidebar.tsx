import { NavLink } from "react-router-dom";
import { Button } from "../ui";
import { useAuth } from "../../context/AuthContext";

export const Sidebar = () => {
  const { logout, user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__nav">
        <div className="sidebar__section">
          <span className="sidebar__label">Area</span>
          {user.role === "DIPENDENTE" ? <NavLink to="/dashboard">Dashboard</NavLink> : null}
          {user.role === "DIPENDENTE" ? <NavLink to="/my-courses">I miei corsi</NavLink> : null}
          {user.role === "DIPENDENTE" ? <NavLink to="/deadlines">Scadenze</NavLink> : null}
          {user.role === "DIPENDENTE" ? <NavLink to="/completed">Corsi completati</NavLink> : null}
          {user.role === "REFERENTE_ACADEMY" ? (
            <NavLink to="/academy/dashboard">Dashboard</NavLink>
          ) : null}
        </div>
        {user.role === "REFERENTE_ACADEMY" ? (
          <div className="sidebar__section">
            <span className="sidebar__label">Academy</span>
            <NavLink to="/academy/courses">Catalogo corsi</NavLink>
            <NavLink to="/academy/courses/new">Nuovo corso</NavLink>
            <NavLink to="/academy/employees">Dipendenti</NavLink>
            <NavLink to="/academy/assignments">Assegnazioni</NavLink>
            <NavLink to="/academy/assignments/new">Nuova assegnazione</NavLink>
            <NavLink to="/academy/statistics">Statistiche</NavLink>
            <NavLink to="/academy/referents">Referenti Academy</NavLink>
          </div>
        ) : null}
      </div>
      <Button className="sidebar__logout" variant="secondary" onClick={logout}>
        Logout
      </Button>
    </aside>
  );
};

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const Sidebar = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__section">
        <span className="sidebar__label">Area</span>
        {user.role === "USER" ? <NavLink to="/dashboard">Dashboard utente</NavLink> : null}
        {user.role === "ADMIN" ? <NavLink to="/admin/dashboard">Dashboard admin</NavLink> : null}
        <NavLink to="/records">Record generici</NavLink>
      </div>
      {user.role === "ADMIN" ? (
        <div className="sidebar__section">
          <span className="sidebar__label">Amministrazione</span>
          <NavLink to="/admin/users">Gestione utenti</NavLink>
          <NavLink to="/admin/admins">Gestione amministratori</NavLink>
          <NavLink to="/admin/admins/new">Nuovo amministratore</NavLink>
        </div>
      ) : null}
    </aside>
  );
};

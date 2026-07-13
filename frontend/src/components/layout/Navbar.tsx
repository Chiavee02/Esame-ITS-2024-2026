import { Link, NavLink } from "react-router-dom";
import { Button } from "../ui";
import { useAuth } from "../../context/AuthContext";

export const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <header className="navbar">
      <Link className="navbar__brand" to="/">
        ITS Template
      </Link>
      <nav className="navbar__links" aria-label="Navigazione principale">
        {isAuthenticated && user?.role === "USER" ? (
          <NavLink to="/dashboard">Dashboard</NavLink>
        ) : null}
        {isAuthenticated && user?.role === "ADMIN" ? (
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
        ) : null}
        {isAuthenticated ? <NavLink to="/records">Record</NavLink> : null}
        {!isAuthenticated ? <NavLink to="/login">Login utente</NavLink> : null}
        {!isAuthenticated ? <NavLink to="/admin/login">Login admin</NavLink> : null}
      </nav>
      {isAuthenticated ? (
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      ) : (
        <span className="navbar__spacer" aria-hidden="true" />
      )}
    </header>
  );
};

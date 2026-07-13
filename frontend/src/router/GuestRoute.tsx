import { Navigate, Outlet } from "react-router-dom";
import { Loader } from "../components/ui";
import { useAuth } from "../context/AuthContext";

const getDashboardPath = (role: string) => (role === "ADMIN" ? "/admin/dashboard" : "/dashboard");

export const GuestRoute = () => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <Loader label="Caricamento" />;
  }

  if (isAuthenticated && user) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return <Outlet />;
};

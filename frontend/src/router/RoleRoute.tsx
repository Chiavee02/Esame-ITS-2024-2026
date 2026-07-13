import { Navigate, Outlet } from "react-router-dom";
import { Loader } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { Role } from "../types/auth";

type RoleRouteProps = {
  roles: Role[];
};

export const RoleRoute = ({ roles }: RoleRouteProps) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <Loader label="Verifica autorizzazioni" />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

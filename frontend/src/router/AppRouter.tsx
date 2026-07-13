import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { AdminsPage } from "../pages/admin/AdminsPage";
import { NewAdminPage } from "../pages/admin/NewAdminPage";
import { UsersPage } from "../pages/admin/UsersPage";
import { AdminDashboardPage } from "../pages/dashboard/AdminDashboardPage";
import { UserDashboardPage } from "../pages/dashboard/UserDashboardPage";
import { CreateGenericEntityPage } from "../pages/generic/CreateGenericEntityPage";
import { EditGenericEntityPage } from "../pages/generic/EditGenericEntityPage";
import { GenericEntityDetailPage } from "../pages/generic/GenericEntityDetailPage";
import { GenericEntityListPage } from "../pages/generic/GenericEntityListPage";
import { LandingPage } from "../pages/LandingPage";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { UnauthorizedPage } from "../pages/UnauthorizedPage";
import { GuestRoute } from "./GuestRoute";
import { ProtectedRoute } from "./ProtectedRoute";
import { RoleRoute } from "./RoleRoute";

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/unauthorized", element: <UnauthorizedPage /> },
      {
        element: <GuestRoute />,
        children: [
          { path: "/login", element: <LoginPage role="USER" /> },
          { path: "/admin/login", element: <LoginPage role="ADMIN" /> },
          { path: "/register", element: <RegisterPage /> }
        ]
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/records", element: <GenericEntityListPage /> },
          { path: "/records/:id", element: <GenericEntityDetailPage /> },
          {
            element: <RoleRoute roles={["USER"]} />,
            children: [{ path: "/dashboard", element: <UserDashboardPage /> }]
          },
          {
            element: <RoleRoute roles={["ADMIN"]} />,
            children: [
              { path: "/admin/dashboard", element: <AdminDashboardPage /> },
              { path: "/admin/users", element: <UsersPage /> },
              { path: "/admin/admins", element: <AdminsPage /> },
              { path: "/admin/admins/new", element: <NewAdminPage /> },
              { path: "/records/new", element: <CreateGenericEntityPage /> },
              { path: "/records/:id/edit", element: <EditGenericEntityPage /> }
            ]
          }
        ]
      },
      { path: "/admin", element: <Navigate to="/admin/dashboard" replace /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);

export const AppRouter = () => <RouterProvider router={router} />;

import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { AcademyAssignmentDetailPage } from "../pages/academy/AcademyAssignmentDetailPage";
import { AcademyAssignmentsPage } from "../pages/academy/AcademyAssignmentsPage";
import { AcademyDashboardPage } from "../pages/academy/AcademyDashboardPage";
import { AcademyStatisticsPage } from "../pages/academy/AcademyStatisticsPage";
import { AssignmentFormPage } from "../pages/academy/AssignmentFormPage";
import { CourseCatalogPage } from "../pages/academy/CourseCatalogPage";
import { CourseDetailPage } from "../pages/academy/CourseDetailPage";
import { CourseFormPage } from "../pages/academy/CourseFormPage";
import { EmployeesPage } from "../pages/academy/EmployeesPage";
import { NewReferentPage } from "../pages/academy/NewReferentPage";
import { ReferentsPage } from "../pages/academy/ReferentsPage";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { UserDashboardPage } from "../pages/dashboard/UserDashboardPage";
import { AssignmentDetailPage } from "../pages/employee/AssignmentDetailPage";
import { EmployeeAssignmentsPage } from "../pages/employee/EmployeeAssignmentsPage";
import { LandingPage } from "../pages/LandingPage";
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
          { path: "/login", element: <LoginPage role="DIPENDENTE" /> },
          { path: "/academy/login", element: <LoginPage role="REFERENTE_ACADEMY" /> },
          { path: "/register", element: <RegisterPage /> }
        ]
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <RoleRoute roles={["DIPENDENTE"]} />,
            children: [
              { path: "/dashboard", element: <UserDashboardPage /> },
              { path: "/my-courses", element: <EmployeeAssignmentsPage /> },
              { path: "/deadlines", element: <EmployeeAssignmentsPage mode="deadlines" /> },
              { path: "/completed", element: <EmployeeAssignmentsPage mode="completed" /> },
              { path: "/assignments/:id", element: <AssignmentDetailPage /> }
            ]
          },
          {
            element: <RoleRoute roles={["REFERENTE_ACADEMY"]} />,
            children: [
              { path: "/academy/dashboard", element: <AcademyDashboardPage /> },
              { path: "/academy/courses", element: <CourseCatalogPage /> },
              { path: "/academy/courses/new", element: <CourseFormPage /> },
              { path: "/academy/courses/:id", element: <CourseDetailPage /> },
              { path: "/academy/courses/:id/edit", element: <CourseFormPage /> },
              { path: "/academy/employees", element: <EmployeesPage /> },
              { path: "/academy/assignments", element: <AcademyAssignmentsPage /> },
              { path: "/academy/assignments/new", element: <AssignmentFormPage /> },
              { path: "/academy/assignments/:id", element: <AcademyAssignmentDetailPage /> },
              { path: "/academy/assignments/:id/edit", element: <AssignmentFormPage /> },
              { path: "/academy/statistics", element: <AcademyStatisticsPage /> },
              { path: "/academy/referents", element: <ReferentsPage /> },
              { path: "/academy/referents/new", element: <NewReferentPage /> }
            ]
          }
        ]
      },
      { path: "/admin/*", element: <Navigate to="/academy/dashboard" replace /> },
      { path: "/records/*", element: <Navigate to="/academy/courses" replace /> },
      { path: "*", element: <NotFoundPage /> }
    ]
  }
]);

export const AppRouter = () => <RouterProvider router={router} />;

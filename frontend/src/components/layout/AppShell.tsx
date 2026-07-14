import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { useAuth } from "../../context/AuthContext";

export const AppShell = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      <div className={isAuthenticated ? "app__body" : "app__body app__body--guest"}>
        {isAuthenticated ? <Sidebar /> : null}
        <main className="main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

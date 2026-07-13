import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { useAuth } from "../../context/AuthContext";

export const AppShell = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="app">
      <Navbar />
      <div className={isAuthenticated ? "app__body" : "app__body app__body--guest"}>
        {isAuthenticated ? <Sidebar /> : null}
        <main className="main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

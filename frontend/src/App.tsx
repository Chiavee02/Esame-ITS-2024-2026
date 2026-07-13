import { AuthProvider } from "./context/AuthContext";
import { AppRouter } from "./router/AppRouter";

export const App = () => (
  <AuthProvider>
    <AppRouter />
  </AuthProvider>
);

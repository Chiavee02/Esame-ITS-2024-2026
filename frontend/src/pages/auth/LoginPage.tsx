import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert, Button, ButtonLink, Card, Input } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { LoginFormValues, loginFormSchema } from "../../schemas/authSchema";
import { Role } from "../../types/auth";
import { getErrorMessage } from "../../utils/errors";

type LoginPageProps = {
  role: Role;
};

type LocationState = {
  from?: {
    pathname?: string;
  };
};

const getDefaultPath = (role: Role) =>
  role === "REFERENTE_ACADEMY" ? "/academy/dashboard" : "/dashboard";

export const LoginPage = ({ role }: LoginPageProps) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setError(null);
      const authenticatedRole = await login({ ...values, role });
      const state = location.state as LocationState | null;
      navigate(state?.from?.pathname ?? getDefaultPath(authenticatedRole), { replace: true });
    } catch (loginError) {
      setError(getErrorMessage(loginError, "Credenziali non valide"));
    }
  });

  return (
    <div className="auth-page">
      <Card
        actions={
          <ButtonLink to="/" variant="secondary">
            Indietro
          </ButtonLink>
        }
        title={role === "REFERENTE_ACADEMY" ? "Login referente Academy" : "Login dipendente"}
      >
        <form className="form" onSubmit={onSubmit}>
          {error ? <Alert variant="error" message={error} /> : null}
          <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <Button type="submit" isLoading={isSubmitting}>
            Accedi
          </Button>
          {role === "DIPENDENTE" ? (
            <p className="form__hint">
              Non hai un account? <Link to="/register">Registrati</Link>
            </p>
          ) : null}
        </form>
      </Card>
    </div>
  );
};

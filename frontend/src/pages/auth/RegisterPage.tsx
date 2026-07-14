import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, ButtonLink, Card, Input } from "../../components/ui";
import { useAuth } from "../../context/AuthContext";
import { RegisterFormValues, registerFormSchema } from "../../schemas/authSchema";
import { getErrorMessage } from "../../utils/errors";

export const RegisterPage = () => {
  const { register: registerAccount } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      setError(null);
      await registerAccount(values);
      navigate("/dashboard", { replace: true });
    } catch (registerError) {
      setError(getErrorMessage(registerError, "Registrazione non completata"));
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
        title="Registrazione dipendente"
      >
        <form className="form" onSubmit={onSubmit}>
          {error ? <Alert variant="error" message={error} /> : null}
          <div className="form__grid">
            <Input label="Nome" error={errors.firstName?.message} {...register("firstName")} />
            <Input label="Cognome" error={errors.lastName?.message} {...register("lastName")} />
          </div>
          <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password")}
          />
          <Input
            label="Conferma password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          <Button type="submit" isLoading={isSubmitting}>
            Crea account
          </Button>
          <p className="form__hint">
            Hai già un account? <Link to="/login">Accedi</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

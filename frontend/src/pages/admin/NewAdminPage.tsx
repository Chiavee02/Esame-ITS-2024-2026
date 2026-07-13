import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../../api/adminApi";
import { Alert, Button, Card, Input } from "../../components/ui";
import { RegisterFormValues, registerFormSchema } from "../../schemas/authSchema";
import { getErrorMessage } from "../../utils/errors";

export const NewAdminPage = () => {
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
      await adminApi.createAdmin(values);
      navigate("/admin/admins");
    } catch (createError) {
      setError(getErrorMessage(createError, "Creazione amministratore non completata"));
    }
  });

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Amministrazione</span>
          <h1>Nuovo amministratore</h1>
        </div>
      </div>
      <Card>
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
          <div className="form__actions">
            <Button type="submit" isLoading={isSubmitting}>
              Crea amministratore
            </Button>
            <Button variant="secondary" onClick={() => navigate("/admin/admins")}>
              Annulla
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

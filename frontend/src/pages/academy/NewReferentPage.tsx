import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { academyApi } from "../../api/academyApi";
import { Alert, Button, Card, Input } from "../../components/ui";
import { RegisterFormValues, registerFormSchema } from "../../schemas/authSchema";
import { getErrorMessage } from "../../utils/errors";

export const NewReferentPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await academyApi.createReferent(values);
      navigate("/academy/referents");
    } catch (createError) {
      setError(getErrorMessage(createError, "Creazione referente non completata"));
    }
  });

  return (
    <div className="page-stack">
      <div className="page-heading"><div><span className="eyebrow">Academy</span><h1>Nuovo referente Academy</h1></div></div>
      <Card>
        <form className="form" onSubmit={onSubmit}>
          {error ? <Alert variant="error" message={error} /> : null}
          <div className="form__grid"><Input label="Nome" error={errors.firstName?.message} {...register("firstName")} /><Input label="Cognome" error={errors.lastName?.message} {...register("lastName")} /></div>
          <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
          <Input label="Password" type="password" error={errors.password?.message} {...register("password")} />
          <Input label="Conferma password" type="password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
          <div className="form__actions"><Button type="submit" isLoading={isSubmitting}>Crea referente</Button><Button variant="secondary" onClick={() => navigate("/academy/referents")}>Annulla</Button></div>
        </form>
      </Card>
    </div>
  );
};

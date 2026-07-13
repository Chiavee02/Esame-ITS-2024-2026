type AlertVariant = "info" | "success" | "error" | "warning";

type AlertProps = {
  variant?: AlertVariant;
  message: string;
};

export const Alert = ({ message, variant = "info" }: AlertProps) => (
  <div className={`alert alert--${variant}`} role="alert">
    {message}
  </div>
);

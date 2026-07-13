import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isLoading?: boolean;
  icon?: ReactNode;
};

export const Button = ({
  children,
  className = "",
  disabled,
  icon,
  isLoading = false,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) => (
  <button
    className={`button button--${variant} ${className}`.trim()}
    disabled={disabled || isLoading}
    type={type}
    {...props}
  >
    {icon ? <span className="button__icon">{icon}</span> : null}
    <span>{isLoading ? "Caricamento" : children}</span>
  </button>
);

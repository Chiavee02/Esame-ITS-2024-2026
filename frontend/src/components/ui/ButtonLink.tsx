import { Link, LinkProps } from "react-router-dom";

type ButtonLinkVariant = "primary" | "secondary" | "danger" | "ghost";

type ButtonLinkProps = LinkProps & {
  variant?: ButtonLinkVariant;
};

export const ButtonLink = ({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) => (
  <Link className={`button button--${variant} ${className}`.trim()} {...props}>
    <span>{children}</span>
  </Link>
);

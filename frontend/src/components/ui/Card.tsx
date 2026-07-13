import { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  title?: string;
  actions?: ReactNode;
};

export const Card = ({ actions, children, className = "", title, ...props }: CardProps) => (
  <section className={`card ${className}`.trim()} {...props}>
    {title || actions ? (
      <div className="card__header">
        {title ? <h2 className="card__title">{title}</h2> : <span />}
        {actions ? <div className="card__actions">{actions}</div> : null}
      </div>
    ) : null}
    {children}
  </section>
);

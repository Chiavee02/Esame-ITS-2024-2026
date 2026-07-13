type BadgeTone = "neutral" | "success" | "warning" | "danger";

type BadgeProps = {
  children: string;
  tone?: BadgeTone;
};

export const Badge = ({ children, tone = "neutral" }: BadgeProps) => (
  <span className={`badge badge--${tone}`}>{children}</span>
);

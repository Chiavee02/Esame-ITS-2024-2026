type EmptyStateProps = {
  title?: string;
  message: string;
};

export const EmptyState = ({ message, title = "Nessun dato" }: EmptyStateProps) => (
  <div className="empty-state">
    <strong>{title}</strong>
    <span>{message}</span>
  </div>
);

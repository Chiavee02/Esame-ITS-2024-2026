export const Loader = ({ label = "Caricamento" }: { label?: string }) => (
  <div className="loader" role="status">
    <span className="loader__spinner" />
    <span>{label}</span>
  </div>
);

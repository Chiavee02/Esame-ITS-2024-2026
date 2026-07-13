type ToastVariant = "success" | "error" | "info";

type ToastProps = {
  message: string;
  variant?: ToastVariant;
  onClose?: () => void;
};

export const Toast = ({ message, onClose, variant = "info" }: ToastProps) => (
  <div className={`toast toast--${variant}`} role="status">
    <span>{message}</span>
    {onClose ? (
      <button className="toast__close" type="button" onClick={onClose} aria-label="Chiudi">
        X
      </button>
    ) : null}
  </div>
);

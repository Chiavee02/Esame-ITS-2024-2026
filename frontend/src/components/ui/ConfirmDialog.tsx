import { Button } from "./Button";
import { Modal } from "./Modal";

type ConfirmDialogProps = {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export const ConfirmDialog = ({
  confirmLabel = "Conferma",
  isLoading = false,
  isOpen,
  message,
  onCancel,
  onConfirm,
  title
}: ConfirmDialogProps) => (
  <Modal isOpen={isOpen} onClose={onCancel} title={title}>
    <p className="modal__message">{message}</p>
    <div className="modal__footer">
      <Button variant="secondary" onClick={onCancel}>
        Annulla
      </Button>
      <Button variant="danger" isLoading={isLoading} onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);

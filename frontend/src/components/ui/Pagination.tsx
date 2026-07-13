import { Button } from "./Button";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const Pagination = ({ onPageChange, page, totalPages }: PaginationProps) => (
  <nav className="pagination" aria-label="Paginazione">
    <Button variant="secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
      Indietro
    </Button>
    <span className="pagination__label">
      Pagina {page} di {totalPages}
    </span>
    <Button
      variant="secondary"
      disabled={page >= totalPages}
      onClick={() => onPageChange(page + 1)}
    >
      Avanti
    </Button>
  </nav>
);

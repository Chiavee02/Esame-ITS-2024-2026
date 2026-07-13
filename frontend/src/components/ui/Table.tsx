import { ReactNode } from "react";
import { EmptyState } from "./EmptyState";

export type TableColumn<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  width?: string;
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  emptyMessage?: string;
};

export const Table = <T,>({
  columns,
  data,
  emptyMessage = "Nessun risultato disponibile",
  getRowId
}: TableProps<T>) => (
  <div className="table-wrap">
    <table className="table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.header} style={{ width: column.width }}>
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((row) => (
            <tr key={getRowId(row)}>
              {columns.map((column) => (
                <td key={column.header}>{column.cell(row)}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length}>
              <EmptyState message={emptyMessage} />
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

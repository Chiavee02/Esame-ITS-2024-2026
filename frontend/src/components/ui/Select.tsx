import { SelectHTMLAttributes } from "react";

export type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: SelectOption[];
};

export const Select = ({ error, id, label, options, className = "", ...props }: SelectProps) => {
  const selectId = id ?? props.name;

  return (
    <label className={`field ${className}`.trim()} htmlFor={selectId}>
      <span className="field__label">{label}</span>
      <select id={selectId} className="field__control" aria-invalid={Boolean(error)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
};

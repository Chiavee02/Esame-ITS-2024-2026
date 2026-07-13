import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Input = ({ error, id, label, className = "", ...props }: InputProps) => {
  const inputId = id ?? props.name;

  return (
    <label className={`field ${className}`.trim()} htmlFor={inputId}>
      <span className="field__label">{label}</span>
      <input id={inputId} className="field__control" aria-invalid={Boolean(error)} {...props} />
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
};

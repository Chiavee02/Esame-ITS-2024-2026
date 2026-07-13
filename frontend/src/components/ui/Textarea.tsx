import { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export const Textarea = ({ error, id, label, className = "", ...props }: TextareaProps) => {
  const textareaId = id ?? props.name;

  return (
    <label className={`field ${className}`.trim()} htmlFor={textareaId}>
      <span className="field__label">{label}</span>
      <textarea
        id={textareaId}
        className="field__control field__control--textarea"
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  );
};

import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface TextareaInputProps {
  id: string;
  label: string;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function TextareaInput({
  id,
  label,
  placeholder,
  rows = 3,
  maxLength,
  error,
  registration,
}: TextareaInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="zod-form__input zod-form__textarea"
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        {...registration}
      />
      <FormError error={error} />
    </div>
  );
}

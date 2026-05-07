import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface NumberInputProps {
  id: string;
  label: string;
  placeholder?: string;
  min?: number;
  max?: number;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function NumberInput({
  id,
  label,
  placeholder,
  min,
  max,
  error,
  registration,
}: NumberInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        className="zod-form__input"
        placeholder={placeholder}
        min={min}
        max={max}
        {...registration}
      />
      <FormError error={error} />
    </div>
  );
}

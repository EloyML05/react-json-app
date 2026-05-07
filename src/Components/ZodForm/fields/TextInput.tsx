import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface TextInputProps {
  id: string;
  label: string;
  type?: "text" | "email" | "password" | "url";
  placeholder?: string;
  minLength?: number;
  maxLength?: number;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function TextInput({
  id,
  label,
  type = "text",
  placeholder,
  minLength,
  maxLength,
  error,
  registration,
}: TextInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="zod-form__input"
        placeholder={placeholder}
        minLength={minLength}
        maxLength={maxLength}
        {...registration}
      />
      <FormError error={error} />
    </div>
  );
}

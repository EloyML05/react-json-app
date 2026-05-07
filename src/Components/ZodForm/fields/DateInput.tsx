import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface DateInputProps {
  id: string;
  label: string;
  type?: "date" | "datetime-local";
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function DateInput({
  id,
  label,
  type = "date",
  error,
  registration,
}: DateInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="zod-form__input"
        {...registration}
      />
      <FormError error={error} />
    </div>
  );
}

import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface CheckboxInputProps {
  id: string;
  label: string;
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function CheckboxInput({
  id,
  label,
  error,
  registration,
}: CheckboxInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <input id={id} type="checkbox" {...registration} />
      <FormError error={error} />
    </div>
  );
}

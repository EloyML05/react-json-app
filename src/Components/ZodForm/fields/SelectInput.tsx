import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import FormError from "../../FormError/FormError";

export interface SelectInputProps {
  id: string;
  label: string;
  options: string[];
  error?: FieldError;
  registration: UseFormRegisterReturn;
}

export function SelectInput({
  id,
  label,
  options,
  error,
  registration,
}: SelectInputProps) {
  return (
    <div className="zod-form__field">
      <label className="zod-form__label" htmlFor={id}>
        {label}
      </label>
      <select id={id} className="zod-form__input" {...registration}>
        <option value="">— selecciona —</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <FormError error={error} />
    </div>
  );
}

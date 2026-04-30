import "./FormError.css";
import type { FieldError } from "react-hook-form";

export interface FormErrorProps {
  error?: FieldError;
  className?: string;
}

export function FormError({ error, className }: FormErrorProps) {
  if (!error) return null;

  return (
    <div className={`error-container ${className ?? ""}`}>
      <p className="error-message">{error.message}</p>
    </div>
  );
}

export default FormError;

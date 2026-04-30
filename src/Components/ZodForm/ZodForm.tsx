import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { FieldError, Resolver } from "react-hook-form";
import FormError from "../FormError/FormError";
import "./ZodForm.css";

type AnyZodObject = z.ZodObject<z.ZodRawShape>;

type FieldInputType =
  | "text"
  | "number"
  | "email"
  | "password"
  | "checkbox"
  | "url"
  | "date"
  | "datetime-local"
  | "textarea"
  | "select";

interface FieldOverride {
  type?: FieldInputType;
  label?: string;
  placeholder?: string;
  rows?: number;
}

interface ZodFormProps<T extends AnyZodObject> {
  schema: T;
  onSubmit: (data: z.infer<T>) => void;
  submitLabel?: string;
  fieldOverrides?: Partial<Record<keyof z.infer<T> & string, FieldOverride>>;
}

interface StringConstraints {
  minLength?: number;
  maxLength?: number;
}

interface NumberConstraints {
  min?: number;
  max?: number;
}

type ZodCheck = {
  _zod?: { def?: { check?: string; minimum?: number; maximum?: number; value?: number } };
  def?: { format?: string };
};

function unwrapType(type: z.ZodTypeAny): z.ZodTypeAny {
  if (
    type instanceof z.ZodOptional ||
    type instanceof z.ZodNullable ||
    type instanceof z.ZodDefault
  ) {
    return unwrapType(type._def.innerType as z.ZodTypeAny);
  }
  return type;
}

function parseDescription(description?: string | null): { label?: string; placeholder?: string } {
    
  if (!description) return {};
  const [label, placeholder] = description.split("|").map((s) => s.trim());
  return { label, placeholder };
}

function extractStringConstraints(inner: z.ZodString): StringConstraints {
  const result: StringConstraints = {};
  const checks = (inner._def.checks ?? []) as ZodCheck[];
  for (const c of checks) {
    const def = c._zod?.def;
    if (def?.check === "min_length" && def.minimum != null) result.minLength = def.minimum;
    if (def?.check === "max_length" && def.maximum != null) result.maxLength = def.maximum;
  }
  return result;
}

function extractNumberConstraints(inner: z.ZodNumber): NumberConstraints {
  const result: NumberConstraints = {};
  const checks = (inner._def.checks ?? []) as ZodCheck[];
  for (const c of checks) {
    const def = c._zod?.def;
    if ((def?.check === "greater_than" || def?.check === "greater_than_or_equal") && def.value != null)
      result.min = def.value;
    if ((def?.check === "less_than" || def?.check === "less_than_or_equal") && def.value != null)
      result.max = def.value;
  }
  return result;
}

function inferInputType(zodType: z.ZodTypeAny): FieldInputType {
  const inner = unwrapType(zodType);
  if (inner instanceof z.ZodNumber) return "number";
  if (inner instanceof z.ZodBoolean) return "checkbox";
  if (inner instanceof z.ZodEnum) return "select";
  if (inner instanceof z.ZodISODateTime) return "datetime-local";
  if (inner instanceof z.ZodISODate) return "date";
  if (inner instanceof z.ZodString) {
    const checks = (inner._def.checks ?? []) as ZodCheck[];
    const format = checks.find((c) => c.def?.format)?.def?.format;
    if (format === "email") return "email";
    if (format === "url") return "url";
    return "text";
  }
  return "text";
}

export function ZodForm<T extends AnyZodObject>({
  schema,
  onSubmit,
  submitLabel = "Submit",
  fieldOverrides = {},
}: ZodFormProps<T>) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<T>>({
    resolver: zodResolver(schema) as Resolver<z.infer<T>>,
  });

  const fields = Object.entries(schema.shape) as [string, z.ZodTypeAny][];

  return (
    <form className="zod-form" onSubmit={handleSubmit(onSubmit as never)}>
      {fields.map(([name, zodType]) => {
        const inner = unwrapType(zodType);
        const override = (fieldOverrides as Record<string, FieldOverride>)[name] ?? {};
        const inferredType = inferInputType(zodType);
        const inputType = override.type ?? inferredType;
        const isCheckbox = inputType === "checkbox";
        const isTextarea = inputType === "textarea";
        const isSelect = inputType === "select";
        const fieldError = errors[name as keyof typeof errors] as FieldError | undefined;

        const { label: descLabel, placeholder: descPlaceholder } = parseDescription(zodType.description);
        const label = override.label ?? descLabel ?? name;
        const placeholder = override.placeholder ?? descPlaceholder;

        const strConstraints = inner instanceof z.ZodString ? extractStringConstraints(inner) : {};
        const numConstraints = inner instanceof z.ZodNumber ? extractNumberConstraints(inner) : {};

        return (
          <div key={name} className="zod-form__field">
            <label className="zod-form__label" htmlFor={name}>
              {label}
            </label>

            {isSelect && inner instanceof z.ZodEnum ? (
              <select id={name} className="zod-form__input" {...register(name as never)}>
                <option value="">— selecciona —</option>
                {(inner.options as string[]).map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : isTextarea ? (
              <textarea
                id={name}
                className="zod-form__input zod-form__textarea"
                placeholder={placeholder}
                rows={override.rows ?? 3}
                {...(strConstraints.maxLength != null ? { maxLength: strConstraints.maxLength } : {})}
                {...register(name as never)}
              />
            ) : (
              <input
                id={name}
                type={inputType}
                className={isCheckbox ? undefined : "zod-form__input"}
                placeholder={placeholder}
                {...(strConstraints.minLength != null ? { minLength: strConstraints.minLength } : {})}
                {...(strConstraints.maxLength != null ? { maxLength: strConstraints.maxLength } : {})}
                {...(numConstraints.min != null ? { min: numConstraints.min } : {})}
                {...(numConstraints.max != null ? { max: numConstraints.max } : {})}
                {...register(name as never, { valueAsNumber: inputType === "number" })}
              />
            )}

            <FormError error={fieldError} />
          </div>
        );
      })}
      <button type="submit" className="zod-form__submit">
        {submitLabel}
      </button>
    </form>
  );
}

export default ZodForm;

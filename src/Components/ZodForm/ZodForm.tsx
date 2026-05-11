import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { FieldError, Resolver } from "react-hook-form";
import {
  TextInput,
  NumberInput,
  DateInput,
  CheckboxInput,
  SelectInput,
  TextareaInput,
} from "./fields";
import "./ZodForm.css";
import type {
  AnyZodObject,
  FieldInputType,
  FieldOverride,
  ZodFormProps,
  ZodCheck,
  StringConstraints,
  NumberConstraints,
  FormLayout,
} from "./ZodForm.types";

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

function parseDescription(description?: string | null): {
  label?: string;
  placeholder?: string;
} {
  if (!description) return {};
  const [label, placeholder] = description.split("|").map((s) => s.trim());
  return { label, placeholder };
}

function extractStringConstraints(inner: z.ZodString): StringConstraints {
  const result: StringConstraints = {};
  const checks = (inner._def.checks ?? []) as ZodCheck[];
  for (const c of checks) {
    const def = c._zod?.def;
    if (def?.check === "min_length" && def.minimum != null)
      result.minLength = def.minimum;
    if (def?.check === "max_length" && def.maximum != null)
      result.maxLength = def.maximum;
  }
  return result;
}

function extractNumberConstraints(inner: z.ZodNumber): NumberConstraints {
  const result: NumberConstraints = {};
  const checks = (inner._def.checks ?? []) as ZodCheck[];
  for (const c of checks) {
    const def = c._zod?.def;
    if (
      (def?.check === "greater_than" ||
        def?.check === "greater_than_or_equal") &&
      def.value != null
    )
      result.min = def.value;
    if (
      (def?.check === "less_than" || def?.check === "less_than_or_equal") &&
      def.value != null
    )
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

const LAYOUT_CLASS: Record<string, string> = {
  "1col": "grid grid-cols-1 gap-4",
  "2col": "grid grid-cols-2 gap-4",
};

function resolveLayout(layout?: FormLayout): string {
  if (!layout) return "grid grid-cols-1 gap-4";
  return LAYOUT_CLASS[layout] ?? layout;
}

export function ZodForm<T extends AnyZodObject>({
  schema,
  onSubmit,
  submitLabel = "Submit",
  defaultValues,
  layout,
  fieldOverrides = {},
}: ZodFormProps<T>) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<T>>({
    resolver: zodResolver(schema) as Resolver<z.infer<T>>,
    defaultValues: defaultValues as never,
  });

  const fields = Object.entries(schema.shape) as [string, z.ZodTypeAny][];

  const fieldsClass = resolveLayout(layout);

  return (
    <form className="zod-form" onSubmit={handleSubmit(onSubmit as never)}>
      <div className={fieldsClass}>
      {fields.map(([name, zodType]) => {
        const inner = unwrapType(zodType);
        const override =
          (fieldOverrides as Record<string, FieldOverride>)[name] ?? {};
        const overrideAny = override as Record<string, any>;
        const inputType = override.type ?? inferInputType(zodType);
        const fieldError = errors[name as keyof typeof errors] as
          | FieldError
          | undefined;

        const { label: descLabel, placeholder: descPlaceholder } =
          parseDescription(zodType.description);
        const label = override.label ?? descLabel ?? name;
        const placeholder = overrideAny.placeholder ?? descPlaceholder;

        const strConstraints =
          inner instanceof z.ZodString ? extractStringConstraints(inner) : {};
        const numConstraints =
          inner instanceof z.ZodNumber ? extractNumberConstraints(inner) : {};

        if (inputType === "select" && inner instanceof z.ZodEnum) {
          return (
            <SelectInput
              key={name}
              id={name}
              label={label}
              options={inner.options as string[]}
              error={fieldError}
              registration={register(name as never)}
            />
          );
        }

        if (inputType === "textarea") {
          return (
            <TextareaInput
              key={name}
              id={name}
              label={label}
              placeholder={placeholder}
              rows={overrideAny.rows}
              maxLength={strConstraints.maxLength}
              error={fieldError}
              registration={register(name as never)}
            />
          );
        }

        if (inputType === "checkbox") {
          return (
            <CheckboxInput
              key={name}
              id={name}
              label={label}
              error={fieldError}
              registration={register(name as never)}
            />
          );
        }

        if (inputType === "number") {
          return (
            <NumberInput
              key={name}
              id={name}
              label={label}
              placeholder={placeholder}
              min={numConstraints.min}
              max={numConstraints.max}
              error={fieldError}
              registration={register(name as never, { valueAsNumber: true })}
            />
          );
        }

        if (inputType === "date" || inputType === "datetime-local") {
          return (
            <DateInput
              key={name}
              id={name}
              label={label}
              type={inputType}
              error={fieldError}
              registration={register(name as never)}
            />
          );
        }

        // text | email | password | url
        return (
          <TextInput
            key={name}
            id={name}
            label={label}
            type={inputType as "text" | "email" | "password" | "url"}
            placeholder={placeholder}
            minLength={strConstraints.minLength}
            maxLength={strConstraints.maxLength}
            error={fieldError}
            registration={register(name as never)}
          />
        );
      })}
      </div>
      <button type="submit" className="zod-form__submit">
        {submitLabel}
      </button>
    </form>
  );
}

export default ZodForm;

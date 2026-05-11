import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { z } from "zod";
import { ZodForm } from "../ZodForm";

// ─── Schemas reutilizables ────────────────────────────────────────────────────

const basicSchema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  age: z.number().min(18),
  active: z.boolean(),
});

const enumSchema = z.object({
  role: z.enum(["admin", "user", "mod"]),
});

const optionalSchema = z.object({
  nickname: z.string().optional(),
  score: z.number().default(0),
});

const dateSchema = z.object({
  birthday: z.iso.date(),
  meeting: z.iso.datetime(),
});

const urlSchema = z.object({
  website: z.string().url(),
});

const describeSchema = z.object({
  name: z.string().min(2).describe("Full Name | John Doe"),
  email: z.string().email().describe("Email Address"),
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

function renderForm<T extends z.ZodObject<z.ZodRawShape>>(
  schema: T,
  onSubmit = vi.fn(),
  props: Partial<React.ComponentProps<typeof ZodForm>> = {}
) {
  return render(
    <ZodForm schema={schema} onSubmit={onSubmit} {...props} />
  );
}

// ─── Renderizado de campos ────────────────────────────────────────────────────

describe("ZodForm – renderizado de campos", () => {
  it("renderiza un input text para z.string()", () => {
    renderForm(z.object({ name: z.string() }));
    expect(screen.getByRole("textbox", { name: /name/i })).toBeInTheDocument();
  });

  it("renderiza un input email para z.string().email()", () => {
    renderForm(z.object({ email: z.string().email() }));
    const input = screen.getByLabelText(/email/i);
    expect(input).toHaveAttribute("type", "email");
  });

  it("renderiza un input number para z.number()", () => {
    renderForm(z.object({ age: z.number() }));
    const input = screen.getByLabelText(/age/i);
    expect(input).toHaveAttribute("type", "number");
  });

  it("renderiza un checkbox para z.boolean()", () => {
    renderForm(z.object({ active: z.boolean() }));
    expect(screen.getByRole("checkbox", { name: /active/i })).toBeInTheDocument();
  });

  it("renderiza un select con opciones para z.enum()", () => {
    renderForm(enumSchema);
    expect(screen.getByRole("combobox", { name: /role/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "admin" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "user" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "mod" })).toBeInTheDocument();
  });

  it("el select incluye la opción vacía por defecto", () => {
    renderForm(enumSchema);
    expect(screen.getByRole("option", { name: /selecciona/i })).toBeInTheDocument();
  });

  it("renderiza type='url' para z.string().url()", () => {
    renderForm(urlSchema);
    const input = screen.getByLabelText(/website/i);
    expect(input).toHaveAttribute("type", "url");
  });

  it("renderiza type='date' para z.iso.date()", () => {
    renderForm(dateSchema);
    const input = screen.getByLabelText(/birthday/i);
    expect(input).toHaveAttribute("type", "date");
  });

  it("renderiza type='datetime-local' para z.iso.datetime()", () => {
    renderForm(dateSchema);
    const input = screen.getByLabelText(/meeting/i);
    expect(input).toHaveAttribute("type", "datetime-local");
  });

  it("renderiza todos los campos del schema", () => {
    renderForm(basicSchema);
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /active/i })).toBeInTheDocument();
  });

  it("renderiza el botón de envío con el texto por defecto", () => {
    renderForm(basicSchema);
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  it("renderiza el botón de envío con submitLabel personalizado", () => {
    renderForm(basicSchema, vi.fn(), { submitLabel: "Guardar" });
    expect(screen.getByRole("button", { name: /guardar/i })).toBeInTheDocument();
  });
});

// ─── Wrappers opcionales ──────────────────────────────────────────────────────

describe("ZodForm – wrappers Zod", () => {
  it("desenvuelve z.optional() y renderiza el campo", () => {
    renderForm(optionalSchema);
    expect(screen.getByLabelText(/nickname/i)).toBeInTheDocument();
  });

  it("desenvuelve z.default() y renderiza type='number'", () => {
    renderForm(optionalSchema);
    const input = screen.getByLabelText(/score/i);
    expect(input).toHaveAttribute("type", "number");
  });

  it("desenvuelve z.nullable() y renderiza el campo", () => {
    renderForm(z.object({ bio: z.string().nullable() }));
    expect(screen.getByLabelText(/bio/i)).toBeInTheDocument();
  });
});

// ─── .describe() ─────────────────────────────────────────────────────────────

describe("ZodForm – .describe()", () => {
  it("usa la parte izquierda de describe como label", () => {
    renderForm(describeSchema);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
  });

  it("usa la parte derecha de describe como placeholder", () => {
    renderForm(describeSchema);
    const input = screen.getByPlaceholderText(/john doe/i);
    expect(input).toBeInTheDocument();
  });

  it("usa describe sin '|' como label sin placeholder", () => {
    renderForm(describeSchema);
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  });
});

// ─── Constraints HTML ─────────────────────────────────────────────────────────

describe("ZodForm – constraints → atributos HTML", () => {
  it("aplica minLength y maxLength en z.string()", () => {
    renderForm(z.object({ code: z.string().min(2).max(10) }));
    const input = screen.getByLabelText(/code/i);
    expect(input).toHaveAttribute("minLength", "2");
    expect(input).toHaveAttribute("maxLength", "10");
  });

  it("aplica min y max en z.number()", () => {
    renderForm(z.object({ qty: z.number().min(1).max(100) }));
    const input = screen.getByLabelText(/qty/i);
    expect(input).toHaveAttribute("min", "1");
    expect(input).toHaveAttribute("max", "100");
  });
});

// ─── fieldOverrides ───────────────────────────────────────────────────────────

describe("ZodForm – fieldOverrides", () => {
  it("override type='password' cambia el tipo del input", () => {
    renderForm(
      z.object({ password: z.string() }),
      vi.fn(),
      { fieldOverrides: { password: { type: "password" } } }
    );
    const input = screen.getByLabelText(/password/i);
    expect(input).toHaveAttribute("type", "password");
  });

  it("override type='textarea' renderiza un textarea", () => {
    renderForm(
      z.object({ bio: z.string() }),
      vi.fn(),
      { fieldOverrides: { bio: { type: "textarea", rows: 5 } } }
    );
    const textarea = screen.getByRole("textbox", { name: /bio/i });
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("rows", "5");
  });

  it("override label sobreescribe el label del campo", () => {
    renderForm(
      z.object({ name: z.string() }),
      vi.fn(),
      { fieldOverrides: { name: { label: "Nombre completo" } } }
    );
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
  });

  it("override placeholder sobreescribe el placeholder", () => {
    renderForm(
      z.object({ name: z.string() }),
      vi.fn(),
      { fieldOverrides: { name: { placeholder: "Escribe tu nombre" } } }
    );
    expect(screen.getByPlaceholderText(/escribe tu nombre/i)).toBeInTheDocument();
  });

  it("override label tiene prioridad sobre .describe()", () => {
    const schema = z.object({ name: z.string().describe("Describe Label") });
    renderForm(schema, vi.fn(), { fieldOverrides: { name: { label: "Override Label" } } });
    expect(screen.getByLabelText(/override label/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/describe label/i)).not.toBeInTheDocument();
  });
});

// ─── Validación y submit ──────────────────────────────────────────────────────

describe("ZodForm – validación", () => {
  it("llama onSubmit cuando todos los campos del esquema son válidos", async () => {
    const onSubmit = vi.fn();
    // z.object({}) no tiene campos → validación siempre pasa sin input del usuario
    renderForm(z.object({}), onSubmit);
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(onSubmit).toHaveBeenCalledWith({}, expect.anything());
  });

  it("no llama onSubmit cuando hay campos inválidos", async () => {
    const onSubmit = vi.fn();
    // Campo requerido sin valor (la entrada queda vacía ''), min(1) lo rechaza
    renderForm(z.object({ name: z.string().min(1) }), onSubmit);
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("muestra el mensaje de error de Zod bajo el campo inválido", async () => {
    // El campo queda vacío (''), que falla z.string().min(1, ...)
    renderForm(
      z.object({ name: z.string().min(1, "Campo obligatorio") }),
      vi.fn()
    );
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(screen.getByText(/campo obligatorio/i)).toBeInTheDocument();
  });

  it("no muestra errores inicialmente", () => {
    renderForm(z.object({ name: z.string().min(5, "Error") }));
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
  });

  it("envía booleano false cuando el checkbox no se ha modificado (z.boolean().default)", async () => {
    const onSubmit = vi.fn();
    // z.boolean().default(false): checkbox sin marcar → false → validación pasa
    renderForm(z.object({ active: z.boolean().default(false) }), onSubmit);
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(onSubmit).toHaveBeenCalledWith({ active: false }, expect.anything());
  });

  it("envía strings vacíos para campos opcionales sin rellenar", async () => {
    const onSubmit = vi.fn();
    // z.string().optional() acepta '' → validación pasa sin escribir en el input
    renderForm(z.object({ name: z.string().optional() }), onSubmit);
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(onSubmit).toHaveBeenCalled();
  });

  it("el textarea heredado de fieldOverrides respeta maxLength del schema", () => {
    renderForm(
      z.object({ bio: z.string().max(200) }),
      vi.fn(),
      { fieldOverrides: { bio: { type: "textarea" } } }
    );
    const textarea = screen.getByRole("textbox", { name: /bio/i });
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("maxLength", "200");
  });
});

// ─── defaultValues ────────────────────────────────────────────────────────────

describe("ZodForm – defaultValues", () => {
  it("pre-rellena un input text con el valor inicial", () => {
    renderForm(
      z.object({ name: z.string() }),
      vi.fn(),
      { defaultValues: { name: "Juan" } }
    );
    expect(screen.getByLabelText(/name/i)).toHaveValue("Juan");
  });

  it("pre-rellena un input number con el valor inicial", () => {
    renderForm(
      z.object({ age: z.number() }),
      vi.fn(),
      { defaultValues: { age: 25 } }
    );
    expect(screen.getByLabelText(/age/i)).toHaveValue(25);
  });

  it("pre-marca un checkbox con el valor inicial true", () => {
    renderForm(
      z.object({ active: z.boolean() }),
      vi.fn(),
      { defaultValues: { active: true } }
    );
    expect(screen.getByRole("checkbox", { name: /active/i })).toBeChecked();
  });

  it("envía el defaultValue cuando no se modifica el campo", async () => {
    const onSubmit = vi.fn();
    renderForm(
      z.object({ name: z.string().min(1) }),
      onSubmit,
      { defaultValues: { name: "Juan" } }
    );
    await act(async () => {
      fireEvent.submit(screen.getByRole("button", { name: /submit/i }).closest("form")!);
    });
    expect(onSubmit).toHaveBeenCalledWith({ name: "Juan" }, expect.anything());
  });

  it("pre-rellena varios campos a la vez", () => {
    renderForm(
      z.object({ first: z.string(), last: z.string() }),
      vi.fn(),
      { defaultValues: { first: "Ana", last: "García" } }
    );
    expect(screen.getByLabelText(/first/i)).toHaveValue("Ana");
    expect(screen.getByLabelText(/last/i)).toHaveValue("García");
  });
});

// ─── layout ───────────────────────────────────────────────────────────────────

describe("ZodForm – layout", () => {
  it("sin layout aplica grid de 1 columna por defecto", () => {
    renderForm(z.object({ name: z.string() }));
    const div = screen.getByLabelText(/name/i).closest("div.grid");
    expect(div).toHaveClass("grid-cols-1");
  });

  it("layout='1col' aplica grid-cols-1", () => {
    renderForm(z.object({ name: z.string() }), vi.fn(), { layout: "1col" });
    const div = screen.getByLabelText(/name/i).closest("div.grid");
    expect(div).toHaveClass("grid-cols-1");
  });

  it("layout='2col' aplica grid-cols-2", () => {
    renderForm(z.object({ name: z.string() }), vi.fn(), { layout: "2col" });
    const div = screen.getByLabelText(/name/i).closest("div.grid");
    expect(div).toHaveClass("grid-cols-2");
  });

  it("layout custom se aplica como clase directa", () => {
    renderForm(
      z.object({ name: z.string() }),
      vi.fn(),
      { layout: "grid grid-cols-3 gap-8" }
    );
    const div = screen.getByLabelText(/name/i).closest("div.grid");
    expect(div).toHaveClass("grid-cols-3", "gap-8");
  });
});

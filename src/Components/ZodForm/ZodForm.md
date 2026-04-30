# ZodForm

Componente de formulario que **auto-genera campos y errores** a partir de un schema de Zod.

---

## Props

| Prop | Tipo | Requerido | Descripción |
|---|---|---|---|
| `schema` | `z.ZodObject` | ✅ | Schema de Zod. Cada clave se convierte en un campo. |
| `onSubmit` | `(data: z.infer<T>) => void` | ✅ | Callback ejecutado al enviar con datos válidos. |
| `submitLabel` | `string` | — | Texto del botón de envío. Default: `"Submit"`. |
| `fieldOverrides` | `Partial<Record<keyof T, FieldOverride>>` | — | Sobreescribe opciones de campos específicos. |

### `FieldOverride`

```ts
interface FieldOverride {
  type?:        "text" | "number" | "email" | "password" | "checkbox"
              | "url" | "date" | "datetime-local" | "textarea" | "select";
  label?:       string;   // texto de la etiqueta
  placeholder?: string;   // texto de placeholder
  rows?:        number;   // solo para type="textarea", default 3
}
```

---

## Inferencia automática de tipo de input

El componente deduce el tipo de `<input>` según el tipo Zod del campo:

| Tipo Zod | Input generado |
|---|---|
| `z.string()` | `<input type="text">` |
| `z.string().email()` | `<input type="email">` |
| `z.string().url()` | `<input type="url">` |
| `z.number()` | `<input type="number">` |
| `z.boolean()` | `<input type="checkbox">` |
| `z.enum([...])` | `<select>` con `<option>` por cada valor |
| `z.iso.date()` | `<input type="date">` |
| `z.iso.datetime()` | `<input type="datetime-local">` |

> Los wrappers `z.optional()`, `z.nullable()` y `z.default()` se **desenvuelven** automáticamente para detectar el tipo base.

---

## Constraints automáticos → atributos HTML

Los validadores de Zod se mapean a atributos nativos del `<input>`:

| Validador Zod | Atributo HTML |
|---|---|
| `z.string().min(n)` | `minLength={n}` |
| `z.string().max(n)` | `maxLength={n}` |
| `z.number().min(n)` | `min={n}` |
| `z.number().max(n)` | `max={n}` |

---

## Label y placeholder con `.describe()`

Usando `.describe("label | placeholder")` en cualquier campo, separando con `|`:

```ts
z.string().email().describe("Correo electrónico | tu@ejemplo.com")
// → label: "Correo electrónico"
// → placeholder: "tu@ejemplo.com"
```

Si no se usa `.describe()`, el label es el nombre de la clave del schema.

---

## Errores de validación

Los errores de cada campo se muestran automáticamente debajo del input usando el componente `<FormError>` con los mensajes que genera Zod.

---

## Ejemplo completo

```tsx
import { z } from "zod";
import { ZodForm } from "@/Components";

const registroSchema = z.object({
  // texto con label y placeholder via .describe()
  nombre: z.string().min(2).max(50).describe("Nombre completo | Ej: Juan García"),

  // detectado como type="email"
  email: z.string().email().describe("Correo electrónico | tu@email.com"),

  // password requiere override ya que Zod no tiene tipo "password"
  password: z.string().min(8).describe("Contraseña"),

  // type="number" con min/max mapeados a atributos HTML
  edad: z.number().min(18).max(99).describe("Edad"),

  // z.enum → <select> automático
  rol: z.enum(["admin", "editor", "lector"]).describe("Rol"),

  // type="url" detectado por .url()
  sitioWeb: z.string().url().optional().describe("Sitio web | https://misite.com"),

  // type="date" por z.iso.date()
  fechaNacimiento: z.iso.date().describe("Fecha de nacimiento"),

  // z.boolean → <input type="checkbox">
  aceptaTerminos: z.boolean().describe("Acepto los términos y condiciones"),

  // texto largo → textarea via fieldOverrides
  bio: z.string().max(300).optional().describe("Biografía"),
});

export function PaginaRegistro() {
  const handleSubmit = (data: typeof registroSchema._type) => {
    console.log("Datos enviados:", data);
  };

  return (
    <ZodForm
      schema={registroSchema}
      onSubmit={handleSubmit}
      submitLabel="Crear cuenta"
      fieldOverrides={{
        password: { type: "password" },
        bio: { type: "textarea", rows: 4 },
      }}
    />
  );
}


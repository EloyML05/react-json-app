# ZodForm

Componente de formulario que **auto-genera campos y errores** a partir de un schema de Zod.

Los tipos están definidos en [`ZodForm.types.ts`](./ZodForm.types.ts).

---

## Props

| Prop | Tipo | Requerido | Descripción |
|---|---|---|---|
| `schema` | `z.ZodObject` | ✅ | Schema de Zod. Cada clave se convierte en un campo. |
| `onSubmit` | `(data: z.infer<T>) => void` | ✅ | Callback ejecutado al enviar con datos válidos. |
| `submitLabel` | `string` | — | Texto del botón de envío. Default: `"Submit"`. |
| `defaultValues` | `Partial<z.infer<T>>` | — | Valores iniciales para los campos del formulario. |
| `layout` | `FormLayout` | — | Disposición del grid. Default: `"1col"`. |
| `fieldOverrides` | `Partial<Record<keyof T, FieldOverride>>` | — | Sobreescribe opciones de un campo específico por nombre. |
| `typeConfig` | `{ text?: TextFieldConfig; number?: NumberFieldConfig; … }` | — | Aplica configuración por defecto a todos los campos de un tipo. |

> **Prioridad:** `fieldOverrides` > `typeConfig` > inferencia automática del schema.

---

## Layout del formulario (`layout`)

Controla la disposición de los campos mediante un grid de Tailwind.

| Valor | Clase aplicada | Descripción |
|---|---|---|
| `"1col"` *(default)* | `grid grid-cols-1 gap-4` | Una columna. |
| `"2col"` | `grid grid-cols-2 gap-4` | Dos columnas. |
| Clase custom | se aplica directamente | Cualquier clase Tailwind válida. |

```tsx
<ZodForm schema={schema} onSubmit={fn} layout="2col" />
<ZodForm schema={schema} onSubmit={fn} layout="grid grid-cols-3 gap-6" />
```

---

## Valores iniciales (`defaultValues`)

Pre-rellena los campos del formulario. Acepta un objeto parcial con las claves del schema.

```tsx
<ZodForm
  schema={registroSchema}
  onSubmit={fn}
  defaultValues={{
    nombre: "Juan García",
    edad: 25,
    rol: "editor",
  }}
/>
```

---

## Configuración por tipo (`typeConfig`)

Permite definir props por defecto para todos los campos de un tipo sin repetirlas en cada `fieldOverride`.

```tsx
<ZodForm
  schema={schema}
  onSubmit={handleSubmit}
  typeConfig={{
    text:     { showIcon: true, iconName: "user" },
    number:   { placeholder: "0" },
    textarea: { rows: 6 },
    date:     { locale: "es-ES", showActionButtons: true },
    select:   { searchable: true },
  }}
/>
```

---

## Interfaces de configuración de campos

Todas extienden `BaseFieldConfig`. Los tipos están en `ZodForm.types.ts`.

### `BaseFieldConfig` — aplica a todos los tipos

| Prop | Tipo | Descripción |
|---|---|---|
| `type` | `FieldInputType` | Fuerza un tipo de input concreto. |
| `label` | `string` | Texto de la etiqueta. |
| `disabled` | `boolean` | Deshabilita el campo. |
| `showLabel` | `boolean` | Muestra u oculta la etiqueta. |
| `showError` | `boolean` | Muestra u oculta el mensaje de error. |
| `assistText` | `string` | Texto de ayuda bajo el campo. |
| `showAssistText` | `boolean` | Muestra u oculta el texto de ayuda. |
| `hover` | `string` | Tooltip al pasar el cursor. |
| `errorMSG` | `string` | Mensaje de error personalizado (sobreescribe el de Zod). |
| `onChange` | `Function` | Handler adicional al cambio de valor. |
| `value` | `any` | Valor controlado externo. |

### `TextFieldConfig` — `text`, `email`, `password`, `url`

Extiende `BaseFieldConfig` y añade:

| Prop | Tipo | Descripción |
|---|---|---|
| `placeholder` | `string` | Texto de placeholder. |
| `showPlaceholder` | `boolean` | Muestra u oculta el placeholder. |
| `showIcon` | `boolean` | Muestra un icono en el input. |
| `iconName` | `string` | Nombre del icono a mostrar. |
| `readOnlyInput` | `boolean` | Campo de solo lectura. |

### `TextareaFieldConfig` — `textarea`

Extiende `BaseFieldConfig` y añade:

| Prop | Tipo | Descripción |
|---|---|---|
| `placeholder` | `string` | Texto de placeholder. |
| `showPlaceholder` | `boolean` | Muestra u oculta el placeholder. |
| `rows` | `number` | Número de filas visibles. |
| `readOnlyInput` | `boolean` | Campo de solo lectura. |

### `NumberFieldConfig` — `number`

Extiende `BaseFieldConfig` y añade:

| Prop | Tipo | Descripción |
|---|---|---|
| `placeholder` | `string` | Texto de placeholder. |
| `min` | `number` | Valor mínimo (sobreescribe el del schema). |
| `max` | `number` | Valor máximo (sobreescribe el del schema). |
| `step` | `number` | Incremento del input numérico. |
| `showIcon` | `boolean` | Muestra un icono en el input. |
| `iconName` | `string` | Nombre del icono a mostrar. |

### `SelectFieldConfig` — `select`

Extiende `BaseFieldConfig` y añade:

| Prop | Tipo | Descripción |
|---|---|---|
| `searchable` | `boolean` | Activa búsqueda dentro del select. |
| `isCombo` | `boolean` | Modo combobox (input + lista). |
| `comboLabel` | `string` | Label del combo cuando `isCombo` es `true`. |
| `size` | `number` | Número de opciones visibles sin scroll. |
| `mode` | `string` | Modo de selección (`"single"`, `"multiple"`, etc.). |

### `DateFieldConfig` — `date`, `datetime-local`

Extiende `BaseFieldConfig` y añade:

| Prop | Tipo | Descripción |
|---|---|---|
| `blockedYears` | `number[]` | Años deshabilitados en el picker. |
| `blockedMonths` | `number[]` | Meses deshabilitados (0–11). |
| `blockedDates` | `number[]` | Días del mes deshabilitados. |
| `scheduleDates` | `string[]` | Fechas marcadas como disponibles (`"YYYY-MM-DD"`). |
| `locale` | `string` | Locale para el formato de fecha (`"es-ES"`, `"en-US"`, …). |
| `showActionButtons` | `boolean` | Muestra botones de acción (hoy, limpiar). |
| `showclearButton` | `boolean` | Muestra botón para limpiar la fecha. |
| `showWeeK` | `boolean` | Muestra número de semana. |
| `readOnlyInput` | `boolean` | Campo de solo lectura. |

---

## `FieldOverride`

Tipo unión de todas las configuraciones. Se usa en `fieldOverrides` para sobreescribir un campo concreto por nombre:

```ts
type FieldOverride =
  | TextFieldConfig
  | TextareaFieldConfig
  | NumberFieldConfig
  | SelectFieldConfig
  | DateFieldConfig
  | BaseFieldConfig;
```

---

## Inferencia automática de tipo de input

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

| Validador Zod | Atributo HTML |
|---|---|
| `z.string().min(n)` | `minLength={n}` |
| `z.string().max(n)` | `maxLength={n}` |
| `z.number().min(n)` | `min={n}` |
| `z.number().max(n)` | `max={n}` |

---

## Label y placeholder con `.describe()`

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
  nombre:          z.string().min(2).max(50).describe("Nombre completo | Ej: Juan García"),
  email:           z.string().email().describe("Correo electrónico | tu@email.com"),
  password:        z.string().min(8).describe("Contraseña"),
  edad:            z.number().min(18).max(99).describe("Edad"),
  rol:             z.enum(["admin", "editor", "lector"]).describe("Rol"),
  sitioWeb:        z.string().url().optional().describe("Sitio web | https://misite.com"),
  fechaNacimiento: z.iso.date().describe("Fecha de nacimiento"),
  aceptaTerminos:  z.boolean().default(false).describe("Acepto los términos y condiciones"),
  bio:             z.string().max(300).optional().describe("Biografía"),
});

export function PaginaRegistro() {
  return (
    <ZodForm
      schema={registroSchema}
      onSubmit={(data) => console.log(data)}
      submitLabel="Crear cuenta"
      layout="2col"
      defaultValues={{
        nombre: "Juan García",
        email: "juan@ejemplo.com",
        edad: 25,
        rol: "editor",
        sitioWeb: "https://juangarcia.dev",
        aceptaTerminos: false,
      }}
      typeConfig={{
        text:   { showIcon: true },
        date:   { locale: "es-ES", showActionButtons: true },
        select: { searchable: true },
      }}
      fieldOverrides={{
        password: { type: "password" },
        bio:      { type: "textarea", rows: 4 },
        nombre:   { iconName: "user" },
      }}
    />
  );
}
```

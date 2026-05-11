import "./App.css";
import { Buscador } from "./Components";
import { z } from "zod";
import { ZodForm } from "./Components";

const loginSchema = z.object({
  username: z.string().min(3).max(20),
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().min(18).max(120),
  website: z.string().url().optional(),
  bio: z.string().max(200).optional(),
  newsletter: z.boolean().default(false),
  
});
const schema = z.object({
  email: z.string().email().describe("Correo | tu@email.com"),
  role:  z.enum(["admin", "user", "mod"]),
  age:   z.number().min(18).max(99),
  bio:   z.string().max(300).optional(),
  web:   z.string().url().optional(),
  born:  z.iso.date(),
  password: z.string().min(8),

});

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

const registroDefaults = {
  nombre: "Juan García",
  email: "juan@ejemplo.com",
  edad: 25,
  rol: "editor" as const,
  sitioWeb: "https://juangarcia.dev",
  aceptaTerminos: false,
};

function App() {

  return (
    <div className="app">
      {/* <Buscador></Buscador> */}
      <ZodForm
        schema={loginSchema}
        onSubmit={(data) => console.log(data)}
        submitLabel="Login"
      />
      <ZodForm
        schema={schema}
        onSubmit={console.log}
        fieldOverrides={{
          password: { type: "password" },
          bio:      { type: "textarea", rows: 4, label: "Biografía" },
        }}
      />
      <ZodForm
        schema={registroSchema}
        onSubmit={(data) => console.log("Registro:", data)}
        submitLabel="Crear cuenta"
        layout="2col"
        defaultValues={registroDefaults}
        typeConfig={{
          text:   { showIcon: true },
          date:   { locale: "es-ES" },
          select: { searchable: true },
        }}
        fieldOverrides={{
          password:        { type: "password", label: "Contraseña" },
          bio:             { type: "textarea", rows: 4 },
          aceptaTerminos:  { label: "Acepto los términos y condiciones" },
        }}
      />
    </div>
  );
}

export default App;

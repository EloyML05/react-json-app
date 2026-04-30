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
    </div>
    
  );
  
}

export default App;

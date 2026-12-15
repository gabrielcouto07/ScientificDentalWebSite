import { randomUUID } from "node:crypto";
import { z } from "zod";
import { getClientDatabase } from "../lib/client-database.mjs";
import { hashClientPassword } from "../lib/client-password.mjs";

const credentials = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(12).max(128),
}).safeParse({
  name: process.env.CLIENT_ADMIN_NAME,
  email: process.env.CLIENT_ADMIN_EMAIL,
  password: process.env.CLIENT_ADMIN_PASSWORD,
});

if (!credentials.success) {
  console.error("Defina CLIENT_ADMIN_NAME, CLIENT_ADMIN_EMAIL e CLIENT_ADMIN_PASSWORD (12 a 128 caracteres).");
  process.exitCode = 1;
} else {
  let db;
  try {
    const { name, email, password } = credentials.data;
    db = await getClientDatabase();
    const result = await db.execute({
      sql: `INSERT INTO client_accounts (id, name, email, password_hash, role)
            VALUES (?, ?, ?, ?, 'admin') ON CONFLICT (email) DO NOTHING`,
      args: [randomUUID(), name, email, await hashClientPassword(password)],
    });
    if (result.rowsAffected === 0) {
      console.error("Já existe uma conta com esse e-mail.");
      process.exitCode = 1;
    } else {
      console.log("Conta administrativa criada.");
    }
  } catch {
    console.error("Falha ao criar a conta. Confira a configuração e a conexão com o banco.");
    process.exitCode = 1;
  } finally {
    db?.close();
  }
}

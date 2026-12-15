import { randomUUID } from "node:crypto";
import { z } from "zod";
import { getClientDatabase } from "../lib/client-database.mjs";
import { hashClientPassword } from "../lib/client-password.mjs";

const operation = z.enum(["create-admin", "create-client", "reset-password"]).safeParse(process.argv[2]);
const loginSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(12).max(128),
});

if (!operation.success) {
  console.error("Use create-admin, create-client ou reset-password.");
  process.exitCode = 1;
} else {
  await manageAccount(operation.data);
}

async function manageAccount(operation) {
  const isAdmin = operation === "create-admin";
  const reset = operation === "reset-password";
  const prefix = isAdmin ? "CLIENT_ADMIN" : "CLIENT_ACCOUNT";
  const credentials = loginSchema.safeParse({
    email: process.env[`${prefix}_EMAIL`],
    password: process.env[`${prefix}_PASSWORD`],
  });
  const name = z.string().trim().min(2).max(100).safeParse(process.env[`${prefix}_NAME`]);

  if (!credentials.success || (!reset && !name.success)) {
    const required = reset ? "" : `${prefix}_NAME, `;
    console.error(`Defina ${required}${prefix}_EMAIL e ${prefix}_PASSWORD (12 a 128 caracteres).`);
    process.exitCode = 1;
    return;
  }

  let db;
  try {
    const { email, password } = credentials.data;
    db = await getClientDatabase();
    const hash = await hashClientPassword(password);
    if (reset) {
      const [updated] = await db.batch([
        {
          sql: "UPDATE client_accounts SET password_hash = ?, session_version = session_version + 1 WHERE email = ?",
          args: [hash, email],
        },
        {
          sql: "DELETE FROM client_sessions WHERE account_id IN (SELECT id FROM client_accounts WHERE email = ?)",
          args: [email],
        },
      ], "write");
      if (!updated.rowsAffected) {
        console.error("Conta não encontrada.");
        process.exitCode = 1;
        return;
      }
      console.log("Senha atualizada e sessões encerradas.");
    } else {
      const created = await db.execute({
        sql: `INSERT INTO client_accounts (id, name, email, password_hash, role)
              VALUES (?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING`,
        args: [randomUUID(), name.data, email, hash, isAdmin ? "admin" : "client"],
      });
      if (!created.rowsAffected) {
        console.error("Já existe uma conta com esse e-mail.");
        process.exitCode = 1;
        return;
      }
      console.log(isAdmin ? "Conta administrativa criada." : "Conta de cliente criada.");
    }
  } catch {
    console.error("Falha ao gerenciar a conta. Confira a configuração e a conexão com o banco.");
    process.exitCode = 1;
  } finally {
    db?.close();
  }
}

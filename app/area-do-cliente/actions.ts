"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { CLIENT_AREA, requireClientAdmin, signInClient, signOutClient } from "@/lib/client-auth";
import { getClientDatabase } from "@/lib/client-database.mjs";
import { hashClientPassword } from "@/lib/client-password.mjs";
import { requestIp } from "@/lib/rate-limit";

export type PortalFormState = { error?: string; success?: string };

const emailSchema = z.string().trim().toLowerCase().max(254).pipe(z.email());
const passwordSchema = z.string().min(12).max(128);
const accountSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  active: z.enum(["1", "0"]),
});
const adminPath = `${CLIENT_AREA}/contas`;

export async function loginClient(_: PortalFormState, data: FormData): Promise<PortalFormState> {
  const invalid = { error: "E-mail ou senha inválidos." };
  const email = emailSchema.safeParse(data.get("email"));
  const password = z.string().min(1).max(128).safeParse(data.get("password"));
  if (!email.success || !password.success) return invalid;

  try {
    const result = await signInClient(email.data, password.data, await requestIp());
    if (result === "invalid") return invalid;
    if (result === "limited") return { error: "Muitas tentativas. Aguarde alguns minutos e tente novamente." };
  } catch {
    return { error: "A Área do Cliente está temporariamente indisponível. Tente novamente em instantes." };
  }
  redirect(CLIENT_AREA, "replace");
}

export async function logoutClient() {
  await signOutClient();
  redirect(CLIENT_AREA, "replace");
}

export async function saveClientAccount(id: string | null, _: PortalFormState, data: FormData): Promise<PortalFormState> {
  await requireClientAdmin();
  if (id !== null && !z.uuid().safeParse(id).success) return { error: "Conta inválida." };

  const account = accountSchema.safeParse({
    name: data.get("name"),
    email: data.get("email"),
    active: data.get("active"),
  });
  if (!account.success) return { error: "Confira o nome, o e-mail e a situação da conta." };

  const password = passwordSchema.safeParse(data.get("password"));
  if (!password.success && (id === null || data.get("password") !== "")) {
    return { error: "Use uma senha com 12 a 128 caracteres." };
  }

  const { name, email, active } = account.data;
  try {
    const db = await getClientDatabase();
    const hash = password.success ? await hashClientPassword(password.data) : null;
    if (id === null) {
      const created = await db.execute({
        sql: `INSERT INTO client_accounts (id, name, email, password_hash, active, role)
              VALUES (?, ?, ?, ?, ?, 'client') ON CONFLICT (email) DO NOTHING`,
        args: [randomUUID(), name, email, hash, Number(active)],
      });
      if (!created.rowsAffected) return { error: "Já existe uma conta com esse e-mail." };
    } else {
      const [updated] = await db.batch([
        {
          sql: `UPDATE client_accounts
                SET name = ?, email = ?, active = ?, password_hash = COALESCE(?, password_hash),
                    session_version = session_version + CASE WHEN ? IS NOT NULL OR active <> ? OR email <> ? THEN 1 ELSE 0 END
                WHERE id = ? AND role = 'client'
                  AND NOT EXISTS (SELECT 1 FROM client_accounts WHERE email = ? AND id <> ?)`,
          args: [name, email, Number(active), hash, hash, Number(active), email, id, email, id],
        },
        {
          sql: `DELETE FROM client_sessions WHERE account_id = ?
                AND version <> (SELECT session_version FROM client_accounts WHERE id = ? AND role = 'client')`,
          args: [id, id],
        },
      ], "write");
      if (!updated.rowsAffected) return { error: "A conta foi removida ou o e-mail já está em uso." };
    }
  } catch {
    return { error: "Não foi possível salvar a conta. Tente novamente." };
  }

  revalidatePath(adminPath);
  return { success: id === null ? "Conta criada." : "Alterações salvas." };
}

export async function deleteClientAccount(id: string, _: PortalFormState): Promise<PortalFormState> {
  await requireClientAdmin();
  if (!z.uuid().safeParse(id).success) return { error: "Conta inválida." };
  try {
    const db = await getClientDatabase();
    const [, deleted] = await db.batch([
      {
        sql: "DELETE FROM client_sessions WHERE account_id IN (SELECT id FROM client_accounts WHERE id = ? AND role = 'client')",
        args: [id],
      },
      { sql: "DELETE FROM client_accounts WHERE id = ? AND role = 'client'", args: [id] },
    ], "write");
    if (deleted.rowsAffected === 0) return { error: "A conta já foi removida." };
  } catch {
    return { error: "Não foi possível excluir a conta. Tente novamente." };
  }
  revalidatePath(adminPath);
  return { success: "Conta excluída." };
}

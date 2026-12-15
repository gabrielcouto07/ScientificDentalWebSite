import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getClientDatabase } from "./client-database.mjs";
import { verifyClientPassword } from "./client-password.mjs";

export const CLIENT_AREA = "/area-do-cliente";
const sessionCookie = "sd_client_session";
const maxSessionAge = 8 * 60 * 60;

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

async function readToken() {
  const token = (await cookies()).get(sessionCookie)?.value;
  return token && /^[A-Za-z0-9_-]{43}$/.test(token) ? token : undefined;
}

export async function getClientAccount() {
  const token = await readToken();
  if (!token) return null;

  const db = await getClientDatabase();
  const { rows: [row] } = await db.execute({
    sql: `SELECT a.id, a.name, a.role FROM client_sessions s
          JOIN client_accounts a ON a.id = s.account_id
          WHERE s.token_hash = ? AND s.expires_at > ? AND a.active = 1 AND s.version = a.session_version`,
    args: [digest(token), Date.now()],
  });
  if (!row) return null;
  return { id: String(row.id), name: String(row.name), isAdmin: row.role === "admin" };
}

export async function requireClientAdmin() {
  const account = await getClientAccount();
  if (!account) redirect(CLIENT_AREA);
  if (!account.isAdmin) notFound();
  return account;
}

export async function signInClient(email: string, password: string, ip: string) {
  const db = await getClientDatabase();
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const limits = [
    { key: digest(`ip:${ip}`), max: 20 },
    { key: digest(`email:${email}`), max: 10 },
  ];
  const [, ...results] = await db.batch([
    { sql: "DELETE FROM client_login_limits WHERE expires_at <= ?", args: [now] },
    ...limits.map(({ key }) => ({
      sql: `INSERT INTO client_login_limits (key, attempts, expires_at) VALUES (?, 1, ?)
            ON CONFLICT (key) DO UPDATE SET attempts = attempts + 1 RETURNING attempts`,
      args: [key, now + windowMs],
    })),
  ], "write");
  if (results.some(({ rows }, index) => Number(rows[0].attempts) > limits[index].max)) return "limited";

  const { rows: [account] } = await db.execute({
    sql: "SELECT id, password_hash, session_version FROM client_accounts WHERE email = ? AND active = 1",
    args: [email],
  });
  if (!(await verifyClientPassword(password, account ? String(account.password_hash) : undefined))) return "invalid";

  const previousToken = await readToken();
  const token = randomBytes(32).toString("base64url");
  const [, session] = await db.batch([
    { sql: "DELETE FROM client_sessions WHERE expires_at <= ? OR token_hash = ?", args: [now, previousToken ? digest(previousToken) : ""] },
    {
      sql: `INSERT INTO client_sessions (token_hash, account_id, version, expires_at)
            SELECT ?, id, session_version, ? FROM client_accounts
            WHERE id = ? AND active = 1 AND session_version = ?`,
      args: [digest(token), now + maxSessionAge * 1000, account.id, account.session_version],
    },
  ], "write");
  if (session.rowsAffected === 0) return "invalid";

  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: CLIENT_AREA,
    maxAge: maxSessionAge,
  });
  return "success";
}

export async function signOutClient() {
  const token = await readToken();
  if (token) {
    const db = await getClientDatabase();
    await db.execute({ sql: "DELETE FROM client_sessions WHERE token_hash = ?", args: [digest(token)] });
  }
  (await cookies()).set(sessionCookie, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: CLIENT_AREA,
    maxAge: 0,
  });
}

import { createClient } from "@libsql/client";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const schema = [
  `CREATE TABLE IF NOT EXISTS client_accounts (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'client')),
    active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
    session_version INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS client_sessions (
    token_hash TEXT PRIMARY KEY,
    account_id TEXT NOT NULL,
    version INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    FOREIGN KEY (account_id) REFERENCES client_accounts(id) ON DELETE CASCADE
  )`,
  "CREATE INDEX IF NOT EXISTS client_sessions_account ON client_sessions (account_id)",
  "CREATE INDEX IF NOT EXISTS client_sessions_expiry ON client_sessions (expires_at)",
  `CREATE TABLE IF NOT EXISTS client_login_limits (
    key TEXT PRIMARY KEY,
    attempts INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  "CREATE INDEX IF NOT EXISTS client_login_limits_expiry ON client_login_limits (expires_at)",
];

/** @type {Promise<import("@libsql/client").Client> | undefined} */
let database;

export async function getClientDatabase() {
  database ??= openDatabase().catch((error) => {
    database = undefined;
    throw error;
  });
  return database;
}

async function openDatabase() {
  const configuredUrl = process.env.CLIENT_DATABASE_URL;
  const useTursoIntegration = process.env.VERCEL && !configuredUrl;
  const url = useTursoIntegration ? process.env.TURSO_DATABASE_URL : configuredUrl;
  const authToken = useTursoIntegration ? process.env.TURSO_AUTH_TOKEN : process.env.CLIENT_DATABASE_AUTH_TOKEN;
  const local = !url || url.startsWith("file:");

  if (process.env.VERCEL && (local || !authToken)) {
    throw new Error("Conecte a integração Turso ou configure o banco remoto da Área do Cliente na Vercel.");
  }
  if (process.env.NODE_ENV === "production" && !url) {
    throw new Error("Configure CLIENT_DATABASE_URL para a Área do Cliente.");
  }

  if (!url) await mkdir(resolve(".client-data"), { recursive: true });
  const client = createClient({ url: url || "file:.client-data/portal.db", authToken });
  try {
    await client.batch(schema, "write");
    return client;
  } catch (error) {
    client.close();
    throw error;
  }
}

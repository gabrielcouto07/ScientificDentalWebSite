import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const options = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

/** @param {string} password */
export async function hashClientPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await derive(password, salt, 32, options);
  return `${salt}:${hash.toString("hex")}`;
}

/**
 * @param {string} password
 * @param {string | undefined} stored
 */
export async function verifyClientPassword(password, stored) {
  const [salt, hash] = (stored ?? `${"0".repeat(32)}:${"0".repeat(64)}`).split(":");
  const derived = await derive(password, salt, 32, options);
  return timingSafeEqual(Buffer.from(hash, "hex"), derived) && Boolean(stored);
}

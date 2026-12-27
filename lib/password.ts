import { scryptSync, timingSafeEqual } from "node:crypto";

/** Checks a password against "salt:hash" (hex) made by scripts/hash-password.mjs. */
export function checkPassword(password: string, stored: string | undefined) {
  const [salt, hash] = (stored ?? "").split(":");
  if (!salt || hash?.length !== 128) return false;
  return timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(hash, "hex"));
}

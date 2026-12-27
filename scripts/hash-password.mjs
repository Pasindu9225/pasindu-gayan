// Usage: node scripts/hash-password.mjs   (asks for the password, prints ADMIN_PASSWORD_HASH)
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

const rl = createInterface({ input: process.stdin, output: process.stderr });
const password = await rl.question("New admin password (12+ characters): ");
rl.close();
if (password.length < 12) {
  console.error("Too short. Use at least 12 characters.");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
console.log(`ADMIN_PASSWORD_HASH=${salt}:${scryptSync(password, salt, 64).toString("hex")}`);

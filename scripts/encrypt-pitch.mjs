// Encrypts private/pitch.ts (git-ignored) into content/pitch.enc.json.
// Usage: PITCH_PIN=<password> node scripts/encrypt-pitch.mjs
import { writeFileSync } from "node:fs";
import { pbkdf2Sync, randomBytes, createCipheriv } from "node:crypto";
import * as data from "../private/pitch.ts";

const pin = process.env.PITCH_PIN;
if (!pin) throw new Error("PITCH_PIN is not set");
const iterations = 600_000;
const salt = randomBytes(16);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", pbkdf2Sync(pin, salt, iterations, 32, "sha256"), iv);
// WebCrypto expects the auth tag appended to the ciphertext.
const body = Buffer.concat([cipher.update(JSON.stringify(data), "utf8"), cipher.final(), cipher.getAuthTag()]);
const b64 = (b) => b.toString("base64");
writeFileSync("content/pitch.enc.json", JSON.stringify({ iterations, salt: b64(salt), iv: b64(iv), data: b64(body) }) + "\n");

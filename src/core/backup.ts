import { validateSite } from "./content";
import { Site } from "./models";

export type EncryptedBackup = {
  version: "crdtcraft-backup-v1";
  algorithm: "AES-GCM";
  salt: string;
  iv: string;
  ciphertext: string;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();
type RandomSource = (bytes: Uint8Array) => void;

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  if (password.length < 10) throw new Error("Backup password must be at least 10 characters");
  const keyMaterial = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, [
    "deriveKey"
  ]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: toArrayBuffer(salt), iterations: 150000, hash: "SHA-256" },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

export async function encryptBackup(
  site: Site,
  password: string,
  random: RandomSource = (bytes) => {
    crypto.getRandomValues(bytes as unknown as Uint8Array<ArrayBuffer>);
  }
) {
  const salt = new Uint8Array(16);
  const iv = new Uint8Array(12);
  random(salt);
  random(iv);
  const key = await deriveKey(password, salt);
  const plaintext = encoder.encode(JSON.stringify(validateSite(site)));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv: toArrayBuffer(iv) }, key, plaintext)
  );
  return {
    version: "crdtcraft-backup-v1",
    algorithm: "AES-GCM",
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(ciphertext)
  } satisfies EncryptedBackup;
}

export async function decryptBackup(backup: EncryptedBackup, password: string): Promise<Site> {
  if (backup.version !== "crdtcraft-backup-v1" || backup.algorithm !== "AES-GCM") {
    throw new Error("Unsupported backup format");
  }
  const salt = base64ToBytes(backup.salt);
  const iv = base64ToBytes(backup.iv);
  const key = await deriveKey(password, salt);
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: toArrayBuffer(iv) },
    key,
    toArrayBuffer(base64ToBytes(backup.ciphertext))
  );
  return validateSite(JSON.parse(decoder.decode(plaintext)));
}

import { decryptBackup, EncryptedBackup, encryptBackup } from "../../src/core/backup";
import { makeSampleSite } from "../../src/core/samples";

it("encrypts and decrypts a backup without plaintext leakage", async () => {
  const site = makeSampleSite("technical-blog");
  let value = 0;
  const backup = await encryptBackup(site, "correct horse battery", (bytes) => {
    bytes.fill(value);
    value += 1;
    return bytes;
  });
  expect(backup.ciphertext).not.toContain(site.content[0].title);
  await expect(decryptBackup(backup, "wrong horse battery")).rejects.toThrow();
  await expect(decryptBackup(backup, "correct horse battery")).resolves.toMatchObject({
    id: "technical-blog"
  });
});

it("rejects weak passwords and unsupported backup metadata", async () => {
  const site = makeSampleSite("technical-blog");
  await expect(encryptBackup(site, "short")).rejects.toThrow(/at least 10/);
  const invalid: EncryptedBackup = {
    version: "crdtcraft-backup-v1",
    algorithm: "AES-GCM",
    salt: "AA==",
    iv: "AA==",
    ciphertext: "AA=="
  };
  await expect(decryptBackup({ ...invalid, version: "wrong" as EncryptedBackup["version"] }, "correct horse battery")).rejects.toThrow(
    /Unsupported backup format/
  );
});

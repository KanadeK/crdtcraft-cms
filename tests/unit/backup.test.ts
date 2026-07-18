import { decryptBackup, encryptBackup } from "../../src/core/backup";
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

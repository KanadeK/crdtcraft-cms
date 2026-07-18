import { expect, test } from "@playwright/test";

test("persists edited content across refresh", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Title").fill("Offline Saved Title");
  await page.getByRole("button", { name: /^Save$/ }).click();
  await expect(page.getByRole("status")).toContainText("Saved to IndexedDB");
  await page.reload();
  await expect(page.getByLabel("Title")).toHaveValue("Offline Saved Title");
});

test("merges two offline sessions and shows field sources", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Merge demo$/ }).click();
  await expect(page.getByRole("status")).toContainText("Merged two offline browser sessions");
  await expect(page.getByText("browser-b", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Title")).toHaveValue(/field notes/);
});

test("exports Astro files and restores encrypted backup", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^astro$/ }).click();
  await expect(page.getByText(/defineCollection/)).toBeVisible();
  await page.getByRole("button", { name: /^Encrypt$/ }).click();
  await expect(page.getByRole("status")).toContainText("Encrypted backup created");
  await page.getByLabel("Title").fill("Changed after backup");
  await page.getByRole("button", { name: /^Restore$/ }).click();
  await expect(page.getByRole("status")).toContainText("Encrypted backup restored");
  await expect(page.getByLabel("Title")).not.toHaveValue("Changed after backup");
});

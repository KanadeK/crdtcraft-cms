import { IndexedDbSiteStore } from "../../src/adapters/indexedDbStore";
import { makeSampleSite } from "../../src/core/samples";

it("persists and reloads a site through IndexedDB", async () => {
  const store = new IndexedDbSiteStore();
  await store.clear();
  const site = makeSampleSite("product-docs");
  await store.save(site, () => "2026-07-18T00:00:00.000Z");
  await expect(store.get("product-docs")).resolves.toMatchObject({ name: "Product Documentation" });
  await expect(store.list()).resolves.toHaveLength(1);
});

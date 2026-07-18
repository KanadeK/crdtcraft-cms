import Dexie, { Table } from "dexie";
import { validateSite } from "../core/content";
import { Site } from "../core/models";

type StoredSite = {
  id: string;
  site: Site;
  savedAt: string;
};

export class CrdtcraftDatabase extends Dexie {
  sites!: Table<StoredSite, string>;

  constructor(name = "crdtcraft-cms") {
    super(name);
    this.version(1).stores({
      sites: "id, savedAt"
    });
  }
}

export class IndexedDbSiteStore {
  constructor(private readonly db = new CrdtcraftDatabase()) {}

  async save(site: Site, clock: () => string = () => new Date().toISOString()): Promise<void> {
    const parsed = validateSite(site);
    await this.db.sites.put({ id: parsed.id, site: parsed, savedAt: clock() });
  }

  async get(id: string): Promise<Site | undefined> {
    const stored = await this.db.sites.get(id);
    return stored ? validateSite(stored.site) : undefined;
  }

  async list(): Promise<Site[]> {
    const rows = await this.db.sites.orderBy("savedAt").toArray();
    return rows.map((row) => validateSite(row.site));
  }

  async clear(): Promise<void> {
    await this.db.sites.clear();
  }
}

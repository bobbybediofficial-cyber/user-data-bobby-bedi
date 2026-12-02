import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { toMyndyPublicDatabaseRecords } from "@/lib/database/myndy-public-records";

export async function loadMyndyPublicDatabaseRecords() {
  try {
    const filePath = path.join(process.cwd(), "data", "database-data", "myndy-mongodb-data.json");
    const source = await readFile(filePath, "utf8");
    return toMyndyPublicDatabaseRecords(JSON.parse(source) as unknown);
  } catch {
    return [];
  }
}

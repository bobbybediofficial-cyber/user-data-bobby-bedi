import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { projects } from "../../content/projects.ts";
import { toMyndyPublicDatabaseRecords } from "../../lib/database/myndy-public-records.ts";

test("database availability exposes safe metadata variants only", () => {
  assert.deepEqual(new Set(projects.map((project) => project.databaseData.status)), new Set(["available", "coming-soon", "unavailable"]));

  for (const project of projects) {
    const data = project.databaseData;
    assert.ok(data.category.length > 0);
    assert.ok(Array.isArray(data.formatExamples));
    assert.equal("records" in data, false);
    assert.equal("schema" in data, false);
    assert.equal("connection" in data, false);
    assert.equal("download" in data, false);
  }
});

test("unavailable database packages do not advertise formats", () => {
  const unavailable = projects.filter((project) => project.databaseData.status === "unavailable");
  assert.ok(unavailable.length > 0);
  assert.ok(unavailable.every((project) => project.databaseData.formatExamples.length === 0));
});

test("public assets contain no database or export files", async () => {
  const entries = await readdir(path.join(process.cwd(), "public"), { recursive: true });
  const forbiddenAsset = entries.find((entry) => /(?:\.sql|\.sqlite3?|\.db|\.dump|\.csv|\.tsv|\.zip|\.tar|\.gz)$/i.test(entry));

  assert.equal(forbiddenAsset, undefined);
});

test("Myndy database adapter keeps only explicitly public fields", () => {
  const [record] = toMyndyPublicDatabaseRecords([
    {
      _id: { $oid: "private-id" },
      userId: { $oid: "private-user" },
      stripeSessionId: "private-session",
      status: "completed",
      productName: "Professional Plan",
      plan: "professional",
      currency: "usd",
      amount: 299.99,
      metadata: { customerEmail: "private@example.com", client_secret: "private-secret" },
      createdAt: { $date: "2025-08-05T15:03:55.187Z" },
    },
  ]);

  assert.equal(record.status, "completed");
  assert.equal(record.amount, 299.99);
  assert.equal(record.createdAt, "2025-08-05T15:03:55.187Z");
  assert.equal("metadata" in record, false);
  assert.equal("userId" in record, false);
  assert.equal("stripeSessionId" in record, false);
  assert.equal(JSON.stringify(record).includes("private"), false);
});

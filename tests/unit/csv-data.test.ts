import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {
  DEFAULT_PROJECT_SLUG,
  findProjectBySlug,
  getProjectOrDefault,
  projects,
} from "../../content/projects.ts";
import {
  CsvParseError,
  parseCsv,
} from "../../lib/data/csv-parser.ts";
import {
  createPublicDataset,
  DatasetValidationError,
  MAX_PUBLIC_RECORDS,
  validateHeaders,
} from "../../lib/data/dataset-schema.ts";
import {
  getPaginationState,
  getPublicPage,
  MAX_PUBLIC_PAGES,
  PUBLIC_PAGE_SIZE,
} from "../../lib/data/pagination.ts";
import { SOURCE_DATASET_HEADERS } from "../../types/dataset.ts";

test("parses quoted commas, escaped quotes, and embedded newlines", () => {
  const parsed = parseCsv(
    'record_id,business_name\r\nID-1,"Example, Company"\r\nID-2,"A ""quoted"" name"\r\nID-3,"Two\nlines"\r\n',
  );

  assert.deepEqual(parsed.headers, ["record_id", "business_name"]);
  assert.deepEqual(parsed.rows, [
    ["ID-1", "Example, Company"],
    ["ID-2", 'A "quoted" name'],
    ["ID-3", "Two\nlines"],
  ]);
});

test("rejects malformed quoted CSV", () => {
  assert.throws(
    () => parseCsv('record_id,business_name\nID-1,"Unclosed'),
    CsvParseError,
  );
});

test("validates exact required headers and duplicate headers", () => {
  assert.doesNotThrow(() =>
    validateHeaders(SOURCE_DATASET_HEADERS, SOURCE_DATASET_HEADERS),
  );
  assert.throws(
    () => validateHeaders(["Contact Id", "Contact Id"], SOURCE_DATASET_HEADERS),
    (error) =>
      error instanceof DatasetValidationError &&
      error.code === "invalid_headers",
  );
  assert.throws(
    () => validateHeaders(["Contact Id"], SOURCE_DATASET_HEADERS),
    (error) =>
      error instanceof DatasetValidationError &&
      error.code === "invalid_headers",
  );
});

test("looks up projects and falls back to the configured default", () => {
  assert.equal(findProjectBySlug("stakkz")?.displayName, "Stakkz");
  assert.equal(findProjectBySlug("does-not-exist"), undefined);
  assert.equal(getProjectOrDefault("does-not-exist").slug, DEFAULT_PROJECT_SLUG);
  assert.equal(new Set(projects.map((project) => project.slug)).size, 4);
  assert.equal(new Set(projects.map((project) => project.id)).size, 4);
});

test("preserves all nine CSV values in the 500-record public dataset", () => {
  const project = getProjectOrDefault("factiiv");
  const rows = Array.from({ length: MAX_PUBLIC_RECORDS }, (_, index) => {
    const number = String(index + 1).padStart(4, "0");
    return [
      `FC-${number}`,
      "Private",
      "Contact",
      "+15550000000",
      `private-${number}@example.com`,
      `Business ${number}`,
      "2025-01-15T12:00:00-05:00",
      "Jan 20 2025 10:00 AM",
      "private-tag",
    ];
  });
  const dataset = createPublicDataset(project, {
    headers: [...SOURCE_DATASET_HEADERS],
    rows,
  });

  assert.equal(dataset.recordCount, 500);
  assert.deepEqual(dataset.records[0], {
    id: "FC-0001",
    firstName: "Private",
    lastName: "Contact",
    phone: "+15550000000",
    email: "private-0001@example.com",
    businessName: "Business 0001",
    createdAt: "2025-01-15T12:00:00-05:00",
    lastActivity: "Jan 20 2025 10:00 AM",
    tags: "private-tag",
  });
  assert.equal(dataset.records[499].id, "FC-0500");
  assert.equal(dataset.isSynthetic, false);
  assert.equal(JSON.stringify(dataset).includes("private-0001@example.com"), true);
  assert.equal(JSON.stringify(dataset).includes("+15550000000"), true);
  assert.equal(JSON.stringify(dataset).includes("private-tag"), true);
});

test("enforces the hard 500-record public ceiling", () => {
  const project = getProjectOrDefault("factiiv");
  const row = [
    "FC-0001",
    "Private",
    "Contact",
    "+15550000000",
    "private@example.com",
    "Business",
    "2025-01-15T12:00:00-05:00",
    "Jan 20 2025 10:00 AM",
    "private-tag",
  ];

  assert.throws(
    () =>
      createPublicDataset(project, {
        headers: [...SOURCE_DATASET_HEADERS],
        rows: Array.from({ length: 501 }, (_, index) => [
          `FC-${String(index + 1).padStart(4, "0")}`,
          ...row.slice(1),
        ]),
      }),
    (error) =>
      error instanceof DatasetValidationError &&
      error.code === "record_limit_exceeded",
  );
});

test("rejects an empty public fixture instead of rendering partial data", () => {
  const project = getProjectOrDefault("factiiv");

  assert.throws(
    () => createPublicDataset(project, { headers: [...SOURCE_DATASET_HEADERS], rows: [] }),
    (error) => error instanceof DatasetValidationError && error.code === "record_count_mismatch",
  );
});

test("paginates five public pages with correct boundary states", () => {
  const records = Array.from({ length: MAX_PUBLIC_RECORDS }, (_, index) => index + 1);
  const first = getPublicPage(records, 1);
  const fifth = getPublicPage(records, 5);
  const locked = getPaginationState(6);

  assert.equal(PUBLIC_PAGE_SIZE, 100);
  assert.equal(MAX_PUBLIC_PAGES, 5);
  assert.equal(first.records.length, 100);
  assert.equal(first.records[0], 1);
  assert.equal(getPaginationState(1).canGoPrevious, false);
  assert.equal(getPaginationState(1).canGoNext, true);
  assert.equal(fifth.records.length, 100);
  assert.equal(fifth.records[99], 500);
  assert.equal(getPaginationState(5).canGoNext, false);
  assert.equal(locked.isLockedRequest, true);
  assert.equal(locked.page, 5);
});

test("all updated CSV files preserve their first 500 exact rows", async () => {
  for (const project of projects) {
    const source = await readFile(
      path.join(
        process.cwd(),
        "data",
        "public-datasets",
        `${project.slug}.csv`,
      ),
      "utf8",
    );
    const parsed = parseCsv(source);
    const dataset = createPublicDataset(project, {
      headers: parsed.headers,
      rows: parsed.rows.slice(0, MAX_PUBLIC_RECORDS),
    });

    assert.equal(dataset.recordCount, 500);
    assert.equal(dataset.isSynthetic, false);
    assert.deepEqual(dataset.records[0], {
      id: parsed.rows[0][0],
      firstName: parsed.rows[0][1],
      lastName: parsed.rows[0][2],
      phone: parsed.rows[0][3],
      email: parsed.rows[0][4],
      businessName: parsed.rows[0][5],
      createdAt: parsed.rows[0][6],
      lastActivity: parsed.rows[0][7],
      tags: parsed.rows[0][8],
    });
  }
});

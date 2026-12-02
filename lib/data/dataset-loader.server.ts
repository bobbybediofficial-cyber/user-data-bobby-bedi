import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  findProjectBySlug,
  type ProjectSlug,
} from "../../content/projects.ts";
import type {
  DatasetLoadErrorCode,
  DatasetLoadResult,
} from "../../types/dataset.ts";
import { CsvParseError, parseCsv } from "./csv-parser.ts";
import {
  createPublicDataset,
  DatasetValidationError,
  MAX_PUBLIC_RECORDS,
} from "./dataset-schema.ts";

const PUBLIC_DATA_DIRECTORY = path.join(
  process.cwd(),
  "data",
  "public-datasets",
);

function safeError(
  code: DatasetLoadErrorCode,
  message: string,
): DatasetLoadResult {
  return { ok: false, code, message };
}

export async function loadPublicDataset(
  slug: ProjectSlug | string,
): Promise<DatasetLoadResult> {
  const project = findProjectBySlug(slug);

  if (!project) {
    return safeError(
      "invalid_project",
      "The requested project is not available.",
    );
  }

  try {
    const source = await readFile(
      path.join(PUBLIC_DATA_DIRECTORY, `${project.slug}.csv`),
      "utf8",
    );
    const parsed = parseCsv(source);
    const data = createPublicDataset(project, {
      headers: parsed.headers,
      rows: parsed.rows.slice(0, MAX_PUBLIC_RECORDS),
    });

    return { ok: true, data };
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return safeError(
        "missing_file",
        "This project's public preview is not available yet.",
      );
    }

    if (error instanceof DatasetValidationError) {
      return safeError(error.code, error.message);
    }

    if (error instanceof CsvParseError) {
      return safeError(
        "malformed_csv",
        "This project's public preview could not be read safely.",
      );
    }

    return safeError(
      "malformed_csv",
      "This project's public preview is temporarily unavailable.",
    );
  }
}

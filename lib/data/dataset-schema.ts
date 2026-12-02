import type { ParsedCsv } from "./csv-parser.ts";
import type { Project } from "../../content/projects.ts";
import type {
  DatasetLoadErrorCode,
  PublicDataset,
  PublicRecord,
} from "../../types/dataset.ts";

export const MAX_PUBLIC_RECORDS = 500;
export const PUBLIC_PAGE_SIZE = 100;

export class DatasetValidationError extends Error {
  public readonly code: DatasetLoadErrorCode;

  constructor(
    code: DatasetLoadErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "DatasetValidationError";
    this.code = code;
  }
}

function assertUniqueHeaders(headers: readonly string[]) {
  if (new Set(headers).size !== headers.length) {
    throw new DatasetValidationError(
      "invalid_headers",
      "The dataset contains duplicate column headers.",
    );
  }
}

export function validateHeaders(
  headers: readonly string[],
  requiredHeaders: readonly string[],
) {
  assertUniqueHeaders(headers);

  if (headers.length !== requiredHeaders.length) {
    throw new DatasetValidationError(
      "invalid_headers",
      "The dataset columns do not match the approved public schema.",
    );
  }

  const mismatch = requiredHeaders.some(
    (requiredHeader, index) => headers[index] !== requiredHeader,
  );

  if (mismatch) {
    throw new DatasetValidationError(
      "invalid_headers",
      "The dataset columns do not match the approved public schema.",
    );
  }
}

function adaptRecord(
  values: readonly string[],
  rowNumber: number,
): PublicRecord {
  if (values.length !== 9) {
    throw new DatasetValidationError(
      "invalid_record",
      `A public dataset row has an invalid column count at row ${rowNumber}.`,
    );
  }

  const [id, firstName, lastName, phone, email, businessName, createdAt, lastActivity, tags] = values;

  if (!id) {
    throw new DatasetValidationError(
      "invalid_record",
      `A public record is missing its contact identifier at row ${rowNumber}.`,
    );
  }

  return {
    id,
    firstName,
    lastName,
    phone,
    email,
    businessName,
    createdAt,
    lastActivity,
    tags,
  };
}

export function createPublicDataset(
  project: Project,
  parsed: ParsedCsv,
): PublicDataset {
  validateHeaders(parsed.headers, project.dataset.requiredHeaders);

  if (parsed.rows.length > MAX_PUBLIC_RECORDS) {
    throw new DatasetValidationError(
      "record_limit_exceeded",
      "The dataset exceeds the 500-record public limit.",
    );
  }

  if (parsed.rows.length !== project.dataset.publicRecordCount) {
    throw new DatasetValidationError(
      "record_count_mismatch",
      "The public dataset does not contain the configured number of records.",
    );
  }

  const records = parsed.rows.map((row, index) =>
    adaptRecord(row, index + 2),
  );

  if (new Set(records.map((record) => record.id)).size !== records.length) {
    throw new DatasetValidationError(
      "invalid_record",
      "The public dataset contains duplicate record identifiers.",
    );
  }

  return {
    projectId: project.id,
    projectSlug: project.slug,
    label: project.dataset.label,
    isSynthetic: project.dataset.isSynthetic,
    recordCount: records.length,
    columns: project.dataset.columns,
    records,
  };
}

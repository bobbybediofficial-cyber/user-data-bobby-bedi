export const SOURCE_DATASET_HEADERS = [
  "Contact Id",
  "First Name",
  "Last Name",
  "Phone",
  "Email",
  "Business Name",
  "Created",
  "Last Activity",
  "Tags",
] as const;

export type SourceDatasetHeader = (typeof SOURCE_DATASET_HEADERS)[number];
export type PublicDatasetColumnKey =
  | "contact_id"
  | "first_name"
  | "last_name"
  | "phone"
  | "email"
  | "business_name"
  | "created"
  | "last_activity"
  | "tags";
export type DatasetColumnKind = "date" | "text";

export interface DatasetColumn {
  key: PublicDatasetColumnKey;
  label: string;
  kind: DatasetColumnKind;
  isPublic: true;
}

export interface PublicRecord {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  businessName: string;
  createdAt: string;
  lastActivity: string;
  tags: string;
}

export interface PublicDataset {
  projectId: string;
  projectSlug: string;
  label: string;
  isSynthetic: boolean;
  recordCount: number;
  columns: readonly DatasetColumn[];
  records: readonly PublicRecord[];
}

export type DatasetLoadErrorCode =
  | "invalid_project"
  | "missing_file"
  | "malformed_csv"
  | "invalid_headers"
  | "invalid_record"
  | "record_limit_exceeded"
  | "record_count_mismatch";

export type DatasetLoadResult =
  | { ok: true; data: PublicDataset }
  | {
      ok: false;
      code: DatasetLoadErrorCode;
      message: string;
    };

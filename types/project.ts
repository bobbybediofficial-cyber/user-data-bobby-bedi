import type {
  DatasetColumn,
  SourceDatasetHeader,
} from "./dataset.ts";

export type ProjectAccent = "coral" | "gold" | "navy" | "rose";
export type AvailabilityStatus = "available" | "coming-soon" | "unavailable";

export interface AvailabilitySummary {
  status: AvailabilityStatus;
  title: string;
  description: string;
  category: string;
}

export interface DatabaseAvailabilitySummary extends AvailabilitySummary {
  formatExamples: readonly string[];
  lastUpdatedLabel?: string;
}

export interface CouponAvailabilitySummary extends AvailabilitySummary {
  benefitType: string;
  expirationLabel: string;
  eligibilityNote: string;
}

export interface SourcePreviewMetadata {
  status: AvailabilityStatus;
  summary: string;
  stack: readonly string[];
  previewFileCount: number;
  isCurated: true;
}

export type SourcePreviewLanguage = "tsx" | "typescript" | "css" | "json";

export interface SourcePreviewFile {
  id: string;
  path: string;
  language: SourcePreviewLanguage;
  description: string;
  code: string;
}

export interface ProjectSourcePreview {
  projectSlug: string;
  isCompleteSource: false;
  curationNote: string;
  architectureNotes: readonly string[];
  files: readonly SourcePreviewFile[];
}

export interface PaidAccessMessaging {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface DatasetConfiguration {
  label: string;
  description: string;
  columns: readonly DatasetColumn[];
  requiredHeaders: readonly SourceDatasetHeader[];
  publicRecordCount: 500;
  publicRecordLimit: 500;
  pageSize: 100;
  isSynthetic: boolean;
  publicNotice: string;
}

export interface ProjectDefinition {
  id: string;
  slug: string;
  displayName: string;
  shortDescription: string;
  accent: ProjectAccent;
  dataset: DatasetConfiguration;
  sourceCode: SourcePreviewMetadata;
  databaseData: DatabaseAvailabilitySummary;
  coupons: CouponAvailabilitySummary;
  paidAccess: PaidAccessMessaging;
}

import { SOURCE_DATASET_HEADERS } from "../types/dataset.ts";
import type { DatasetColumn } from "../types/dataset.ts";
import type { ProjectDefinition } from "../types/project.ts";

const publicColumns = [
  { key: "contact_id", label: "Contact Id", kind: "text", isPublic: true },
  { key: "first_name", label: "First Name", kind: "text", isPublic: true },
  { key: "last_name", label: "Last Name", kind: "text", isPublic: true },
  { key: "phone", label: "Phone", kind: "text", isPublic: true },
  { key: "email", label: "Email", kind: "text", isPublic: true },
  { key: "business_name", label: "Business", kind: "text", isPublic: true },
  { key: "created", label: "Created", kind: "date", isPublic: true },
  {
    key: "last_activity",
    label: "Last Activity",
    kind: "text",
    isPublic: true,
  },
  { key: "tags", label: "Tags", kind: "text", isPublic: true },
] as const satisfies readonly DatasetColumn[];

const publicNotice = "The table mirrors the authorized CSV columns and values.";

const sharedDataset = {
  columns: publicColumns,
  requiredHeaders: SOURCE_DATASET_HEADERS,
  publicRecordCount: 500,
  publicRecordLimit: 500,
  pageSize: 100,
  isSynthetic: false,
  publicNotice,
} as const;

export const projects = [
  {
    id: "project-red-spectrum",
    slug: "red-spectrum",
    displayName: "Red Spectrum",
    shortDescription:
      "A privacy-reviewed business activity preview for Red Spectrum.",
    accent: "coral",
    dataset: {
      ...sharedDataset,
      label: "Red Spectrum public data preview",
      description:
        "Up to five hundred privacy-reviewed business activity records.",
    },
    sourceCode: {
      status: "available",
      summary:
        "A small, manually curated set of authorized demonstration files.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      previewFileCount: 4,
      isCurated: true,
    },
    databaseData: {
      status: "available",
      title: "Database data available by request",
      description: "Availability metadata only; no database rows are public.",
      category: "Business services dataset",
      formatExamples: ["Structured export", "Delimited data"],
      lastUpdatedLabel: "Placeholder · Q4 2026",
    },
    coupons: {
      status: "available",
      title: "Coupon access available by request",
      description: "Coupon values are deliberately excluded from this site.",
      category: "Service offers",
      benefitType: "General service benefit",
      expirationLabel: "Placeholder · Confirm during review",
      eligibilityNote: "Eligibility must be verified with the project owner.",
    },
    paidAccess: {
      eyebrow: "Receive the data first, then pay $250",
      title: "Request the complete authorized package",
      description:
        "The public site contains a limited preview. Complete access is handled separately after authorization and payment review.",
      ctaLabel: "Request Red Spectrum access",
    },
  },
  {
    id: "project-factiiv",
    slug: "factiiv",
    displayName: "Factiiv",
    shortDescription:
      "A privacy-reviewed business activity preview for Factiiv.",
    accent: "navy",
    dataset: {
      ...sharedDataset,
      label: "Factiiv public data preview",
      description:
        "Up to five hundred privacy-reviewed business activity records.",
    },
    sourceCode: {
      status: "available",
      summary:
        "Curated architecture and interface samples prepared for public display.",
      stack: ["Next.js", "React", "TypeScript"],
      previewFileCount: 5,
      isCurated: true,
    },
    databaseData: {
      status: "available",
      title: "Database data available by request",
      description:
        "Availability metadata only; no schemas or records are public.",
      category: "Business intelligence dataset",
      formatExamples: ["Structured export", "Tabular package"],
      lastUpdatedLabel: "Placeholder · Q4 2026",
    },
    coupons: {
      status: "coming-soon",
      title: "Coupon catalog in preparation",
      description: "No coupon values are stored in the public application.",
      category: "Platform offers",
      benefitType: "Benefit details pending",
      expirationLabel: "Placeholder · Not yet scheduled",
      eligibilityNote: "Terms have not been approved for public listing.",
    },
    paidAccess: {
      eyebrow: "Extended access",
      title: "Request the complete authorized package",
      description:
        "The public site contains a limited preview. Complete access is handled separately after authorization and payment review.",
      ctaLabel: "Request Factiiv access",
    },
  },
  {
    id: "project-stakkz",
    slug: "stakkz",
    displayName: "Stakkz",
    shortDescription:
      "A privacy-reviewed business activity preview for Stakkz.",
    accent: "gold",
    dataset: {
      ...sharedDataset,
      label: "Stakkz public data preview",
      description:
        "Up to five hundred privacy-reviewed business activity records.",
    },
    sourceCode: {
      status: "available",
      summary:
        "Selected public-safe examples of catalog and presentation code.",
      stack: ["Next.js", "TypeScript", "CSS"],
      previewFileCount: 3,
      isCurated: true,
    },
    databaseData: {
      status: "coming-soon",
      title: "Database package in preparation",
      description: "No database details or records are included in the site.",
      category: "Commerce dataset",
      formatExamples: ["Format review pending"],
      lastUpdatedLabel: "Placeholder · Review pending",
    },
    coupons: {
      status: "available",
      title: "Coupon access available by request",
      description:
        "Only availability is public; codes remain outside the application.",
      category: "Commerce offers",
      benefitType: "General purchase benefit",
      expirationLabel: "Placeholder · Confirm during review",
      eligibilityNote:
        "Availability and eligibility require owner confirmation.",
    },
    paidAccess: {
      eyebrow: "Extended access",
      title: "Request the complete authorized package",
      description:
        "The public site contains a limited preview. Complete access is handled separately after authorization and payment review.",
      ctaLabel: "Request Stakkz access",
    },
  },
  {
    id: "project-myndy",
    slug: "myndy",
    displayName: "Myndy",
    shortDescription: "A privacy-reviewed business activity preview for Myndy.",
    accent: "rose",
    dataset: {
      ...sharedDataset,
      label: "Myndy public data preview",
      description:
        "Up to five hundred privacy-reviewed business activity records.",
    },
    sourceCode: {
      status: "available",
      summary:
        "Selected source excerpts from the ai-employee-fr Myndy frontend.",
      stack: ["Next.js", "React", "TypeScript", "Redux Toolkit"],
      previewFileCount: 5,
      isCurated: true,
    },
    databaseData: {
      status: "unavailable",
      title: "No database package currently offered",
      description:
        "No communications data or database content is included in the public catalog.",
      category: "Communications dataset",
      formatExamples: [],
    },
    coupons: {
      status: "unavailable",
      title: "No public coupon offering",
      description: "Availability can be updated centrally if this changes.",
      category: "Communications offers",
      benefitType: "No benefit currently listed",
      expirationLabel: "Not applicable",
      eligibilityNote:
        "No access request is currently offered for this project.",
    },
    paidAccess: {
      eyebrow: "Extended access",
      title: "Request the complete authorized package",
      description:
        "The public site contains a limited preview. Complete access is handled separately after authorization and payment review.",
      ctaLabel: "Request Myndy access",
    },
  },
] as const satisfies readonly ProjectDefinition[];

export type Project = (typeof projects)[number];
export type ProjectSlug = Project["slug"];

export const DEFAULT_PROJECT_SLUG: ProjectSlug = "red-spectrum";

export function findProjectBySlug(slug: string | null | undefined) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectOrDefault(slug: string | null | undefined): Project {
  return (
    findProjectBySlug(slug) ??
    projects.find((project) => project.slug === DEFAULT_PROJECT_SLUG) ??
    projects[0]
  );
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return projects.some((project) => project.slug === value);
}

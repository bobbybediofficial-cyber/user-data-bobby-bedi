import type { ProjectSourcePreview } from "../types/project.ts";

export const sourcePreviews = {
  "red-spectrum": {
    projectSlug: "red-spectrum",
    isCompleteSource: false,
    curationNote: "Four short, fictional modules demonstrating presentation patterns only.",
    architectureNotes: [
      "Server-rendered editorial sections with small interaction islands.",
      "Theme values flow through semantic design tokens.",
      "Demonstration content contains no production integrations.",
    ],
    files: [
      {
        id: "rs-page",
        path: "app/showcase/page.tsx",
        language: "tsx",
        description: "A small server-rendered showcase entry point.",
        code: `import { SpectrumHero } from "@/ui/spectrum-hero";

export default function ShowcasePage() {
  return (
    <main>
      <SpectrumHero eyebrow="Public demo" title="Signal in every shade" />
    </main>
  );
}`,
      },
      {
        id: "rs-hero",
        path: "ui/spectrum-hero.tsx",
        language: "tsx",
        description: "A presentational hero with explicit, typed props.",
        code: `interface SpectrumHeroProps {
  eyebrow: string;
  title: string;
}

export function SpectrumHero({ eyebrow, title }: SpectrumHeroProps) {
  return <header aria-labelledby="spectrum-title"><p>{eyebrow}</p><h1 id="spectrum-title">{title}</h1></header>;
}`,
      },
      {
        id: "rs-tokens",
        path: "styles/spectrum.css",
        language: "css",
        description: "A compact demonstration token layer.",
        code: `:root {
  --demo-coral: #ee6257;
  --demo-navy: #0b1f3a;
  --demo-surface: #fffdf9;
}

.spectrum-panel { background: var(--demo-surface); color: var(--demo-navy); }`,
      },
      {
        id: "rs-config",
        path: "content/showcase.ts",
        language: "typescript",
        description: "Safe public copy stored separately from presentation code.",
        code: `export const showcaseCopy = {
  eyebrow: "Curated demonstration",
  title: "A clear visual spectrum",
  description: "Fictional copy for a public interface preview.",
} as const;`,
      },
    ],
  },
  factiiv: {
    projectSlug: "factiiv",
    isCompleteSource: false,
    curationNote: "Five small modules illustrating a public data-catalog architecture.",
    architectureNotes: [
      "CSV validation stays in a server-only data boundary.",
      "Interactive pagination receives an authorized public view model.",
      "Content and project metadata are centralized and typed.",
    ],
    files: [
      {
        id: "fc-page",
        path: "app/catalog/page.tsx",
        language: "tsx",
        description: "A server page composing a static heading and catalog region.",
        code: `import { CatalogRegion } from "@/catalog/catalog-region";

export default function CatalogPage() {
  return <><h1>Authorized data preview</h1><CatalogRegion /></>;
}`,
      },
      {
        id: "fc-schema",
        path: "data/public-schema.ts",
        language: "typescript",
        description: "A minimal allowlist for public demonstration fields.",
        code: `export const publicFields = ["recordId", "businessName", "status"] as const;

export type PublicField = (typeof publicFields)[number];

export function isPublicField(value: string): value is PublicField {
  return publicFields.includes(value as PublicField);
}`,
      },
      {
        id: "fc-card",
        path: "catalog/summary-card.tsx",
        language: "tsx",
        description: "A reusable summary primitive with semantic output.",
        code: `interface SummaryCardProps { label: string; value: string; }

export function SummaryCard({ label, value }: SummaryCardProps) {
  return <article><p>{label}</p><strong>{value}</strong></article>;
}`,
      },
      {
        id: "fc-pagination",
        path: "catalog/pagination.ts",
        language: "typescript",
        description: "Public-page bounds represented as pure logic.",
        code: `const publicPages = 5;

export function clampPublicPage(requested: number) {
  return Math.min(Math.max(Math.trunc(requested) || 1, 1), publicPages);
}`,
      },
      {
        id: "fc-theme",
        path: "styles/catalog.css",
        language: "css",
        description: "Small layout rules for a horizontally scrollable table.",
        code: `.table-frame {
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 1rem;
}

.table-frame table { min-width: 64rem; width: 100%; }`,
      },
    ],
  },
  stakkz: {
    projectSlug: "stakkz",
    isCompleteSource: false,
    curationNote: "Three fictional commerce-interface modules selected for layout demonstration.",
    architectureNotes: [
      "Catalog presentation is separated from typed product summaries.",
      "State remains local to the smallest interactive control.",
      "The samples include no checkout, customer, or payment implementation.",
    ],
    files: [
      {
        id: "st-grid",
        path: "commerce/product-grid.tsx",
        language: "tsx",
        description: "A semantic product-summary list using fictional values.",
        code: `const demoProducts = ["Canvas Tote", "Desk Tray", "Field Notes"];

export function ProductGrid() {
  return <ul>{demoProducts.map((name) => <li key={name}><article><h2>{name}</h2></article></li>)}</ul>;
}`,
      },
      {
        id: "st-filter",
        path: "commerce/category-filter.tsx",
        language: "tsx",
        description: "A tiny accessible category control.",
        code: `interface CategoryFilterProps { value: string; onChange: (value: string) => void; }

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return <select aria-label="Category" value={value} onChange={(event) => onChange(event.target.value)}><option>All</option><option>Home</option></select>;
}`,
      },
      {
        id: "st-card",
        path: "styles/product-card.css",
        language: "css",
        description: "Restrained demonstration styling for catalog cards.",
        code: `.product-card {
  display: grid;
  gap: 0.75rem;
  padding: 1.25rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
}`,
      },
    ],
  },
  myndy: {
    projectSlug: "myndy",
    isCompleteSource: false,
    curationNote:
      "Five short excerpts selected from the ai-employee-fr Myndy frontend. These are representative files, not the complete source.",
    architectureNotes: [
      "The Next.js frontend combines AI-agent controls, communications, phone-number workflows, and an AI site builder.",
      "Only small, configuration-free excerpts are included in this public preview.",
    ],
    files: [
      {
        id: "my-site-render",
        path: "ai-employee-fr/src/app/site/[slug]/SiteRender.tsx",
        language: "tsx",
        description: "The client boundary that renders a published AI-built site.",
        code: `"use client";

import React from "react";
import { Render, type Data } from "@measured/puck";
import { config } from "@/lib/puck/config";

interface SiteRenderProps { data: Data; title: string; }

const SiteRender: React.FC<SiteRenderProps> = ({ data, title }) => {
  const withTitle: Data = {
    ...data,
    root: { ...data.root, props: { ...(data.root?.props ?? {}), title } },
  };
  return <Render config={config} data={withTitle} />;
};

export default SiteRender;`,
      },
      {
        id: "my-site-brief",
        path: "ai-employee-fr/src/lib/siteBrief.ts",
        language: "typescript",
        description: "Typed inputs collected before generating an AI-built business site.",
        code: `export type BaseDesign = "scratch" | "myndy";

export interface SiteBrief {
  businessName: string;
  industry: string;
  goal: string;
  tone: string;
  baseDesign: BaseDesign;
  details: string;
}

export const emptyBrief = (businessName: string): SiteBrief => ({
  businessName,
  industry: "",
  goal: GOALS[0],
  tone: TONES[0],
  baseDesign: "scratch",
  details: "",
});`,
      },
      {
        id: "my-number-provisioning",
        path: "ai-employee-fr/src/utils/awaitBusinessNumber.ts",
        language: "typescript",
        description: "Polling logic that waits for a purchased business number to become active.",
        code: `while (Date.now() - startedAt < maxWaitMs) {
  try {
    const response = await getPurchasedNumbers({
      limit: 1,
      user_id: userId,
      workspace_id: workspaceId,
      status: "active",
    });
    if (response?.purchased_numbers?.length) {
      found = true;
      break;
    }
  } catch (error) {
    console.error("Could not check phone number provisioning status:", error);
  }

  await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
}`,
      },
      {
        id: "my-contact-sync",
        path: "ai-employee-fr/src/utils/contactsSync.ts",
        language: "typescript",
        description: "A browser event bridge that sends a selected lead to communications.",
        code: `export const syncSingleLeadToCommunications = (lead: {
  lead_id?: string;
  name: string;
  phone: string;
  notes?: string;
}) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("addLeadToCommunications", {
        detail: lead,
      })
    );
  }
};`,
      },
      {
        id: "my-agent-preview",
        path: "ai-employee-fr/src/store/slices/agentPreviewSlice.ts",
        language: "typescript",
        description: "Per-agent preview state used by Myndy's agent configuration experience.",
        code: `type PreviewMode = "mobile" | "desktop";

interface AgentPreviewCacheEntry {
  websiteUrl: string | null;
  mobileSrcDoc: string;
  viewMode: PreviewMode;
  hasLoadedWebsite: boolean;
  desktopPreviewLoaded: boolean;
  widgetPosition: string | null;
  widgetPrimaryColor: string | null;
  loading: boolean;
}

interface AgentPreviewState {
  byAgentId: Record<string, AgentPreviewCacheEntry>;
}`,
      },
    ],
  },
} as const satisfies Record<string, ProjectSourcePreview>;

export function getSourcePreview(slug: string) {
  return sourcePreviews[slug as keyof typeof sourcePreviews] ?? sourcePreviews["red-spectrum"];
}

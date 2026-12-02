# Red Spectrum User Data: Frontend Architecture

Status: Phase 1 architecture only  
Brand: **Red Spectrum User Data**  
Framework baseline: Next.js 16.4.6, React 19.3, TypeScript, Tailwind CSS 4.3, pnpm 12

## 1. Purpose and non-negotiable boundaries

Red Spectrum User Data is a public, frontend-focused catalog for presenting authorized CSV data previews, curated source-code previews, database-data availability, coupon availability, and explanatory editorial content. It does not provide authentication, checkout, a database connection, or a protected download service in this phase.

The public application is a preview and discovery surface, not a security boundary. A blurred, hidden, disabled, or paywalled element in browser code is still public. Therefore:

- only data and code the owner is legally authorized to publish may enter the repository or deployment;
- a public CSV contains at most the 500 records intentionally released for that project;
- full/private CSVs, personal or sensitive information, database exports, credentials, secrets, private source code, and unreleased coupons must never be stored in `public/`, imported by Client Components, serialized into the React Server Component payload, included in generated HTML or metadata, committed as fixtures, or hidden with CSS;
- locked/full content is represented only by safe availability metadata and access-request copy;
- a future paid delivery flow requires a real authenticated backend or an approved external fulfillment service and a separate threat model;
- synthetic placeholder data must be visibly and programmatically labeled as synthetic.

## 2. Audit baseline

The repository is an unmodified `create-next-app` starter apart from generated configuration:

- `app/layout.tsx`, `app/page.tsx`, and `app/globals.css` contain the default starter UI.
- `public/` contains only the default Next/Vercel SVG assets.
- `.agents/`, `.codex/`, and `.aws/` are empty; no project-local skills, design files, logos, CSVs, or content resources are available.
- `package.json` contains only Next.js, React, React DOM, Tailwind, TypeScript, and ESLint dependencies.
- `next.config.ts` enables stable `cacheComponents`, `partialPrefetching`, the Tailwind Turbopack CSS loader, and experimental agent feedback.
- TypeScript is strict and uses the `@/*` root alias.
- ESLint uses the Next.js Core Web Vitals and TypeScript presets.
- `.env*` files are ignored.
- the `.git` directory is present but empty, so this workspace is not currently recognized as a Git repository and a working-tree status cannot be obtained.

No Phase 2 implementation should assume a design asset or dataset already exists. Every later phase must re-check for newly supplied user files before creating placeholders.

## 3. Next.js 16.4.6 constraints that shape the design

1. Pages and layouts are Server Components by default. Client Components are leaf-level interaction islands only.
2. A `'use client'` boundary pulls its imports into the client module graph. Server-only CSV and content modules must never be imported beneath that boundary.
3. Props passed to Client Components are serialized to the browser. Passing a value is disclosure even when it is not visibly rendered.
4. Server-only loaders should import `server-only` so an accidental client import fails at build time.
5. `params` and `searchParams` are promises in the current App Router APIs. Reading page `searchParams` makes that portion URL-dependent and should sit behind an appropriate Suspense boundary with Cache Components.
6. `cacheComponents: true` and `partialPrefetching: true` are already enabled. Partial Prerendering is part of Cache Components; legacy PPR flags are removed.
7. Old route-wide `dynamic = 'force-static'` advice is not the default plan. If a route must be guaranteed static, use the current `ensureStatic` levels (`shell`, `prefetch`, or `navigation`) only after verifying the route contains no incompatible runtime work.
8. Cache Components require the Node.js runtime; do not add a route-segment `runtime` export.
9. Partial Prefetching makes default links prefetch the shared App Shell. Use `prefetch={true}` only when URL-specific cached content genuinely needs eager loading.
10. React Activity may preserve recently visited route state. Menus and dialogs must close from explicit navigation/visibility behavior rather than assuming unmount.
11. Metadata exports work only in Server Components. Static page metadata is preferable because these routes and their copy are known at build time.
12. JSON-LD should be a native `<script type="application/ld+json">`; serialize it with `JSON.stringify(value).replace(/</g, '\\u003c')`.
13. Global CSS should remain truly global. Tailwind utilities cover most component styling; CSS Modules are reserved for scoped effects that utilities cannot express cleanly.
14. Next.js route announcements use the document title, then `h1`, then pathname. Every page needs a unique title and a clear `h1`.
15. Async Server Components are best covered by end-to-end tests; pure parsers and registries remain good unit-test targets.

## 4. Route map and rendering plan

| URL | Purpose | Rendering/data plan |
| --- | --- | --- |
| `/` | Users Data; default landing page | Static shared shell plus a Suspense-contained, URL-specific server dataset region. `?project=<slug>` changes the selected project on the same pathname. The authorized 500-row subset is passed to a small client table island for in-page pagination. |
| `/source-code` | Curated project source-code overview | Server-rendered editorial shell and selected-project preview. `?project=<slug>` selects a project on the same route. Only curated snippets are serialized. File switching/copy feedback may be a client island. |
| `/database-data` | Project database-data availability | Fully static Server Component using safe project metadata. No records, schema, samples, or exports. |
| `/coupons` | Project coupon availability | Fully static Server Component using safe availability metadata. No coupon values exist in the rendered tree or bundle. |
| `/why-this` | Purpose, principles, disclosure, and placeholder editorial content | Fully static semantic editorial page. |

Query variants are interface state, not separate table-page routes. Canonical URLs omit project and pagination query values. The navigation always links Users Data to `/`; its item is conditionally omitted only when the current pathname is `/`.

No custom Route Handler is needed. CSV files are read directly by server-only modules. There is no client-to-API fetch and no database/backend in this architecture.

## 5. Proposed project structure

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
├── error.tsx
├── global-error.tsx
├── not-found.tsx
├── icon.tsx
├── opengraph-image.tsx
├── robots.ts
├── sitemap.ts
├── source-code/
│   └── page.tsx
├── database-data/
│   └── page.tsx
├── coupons/
│   └── page.tsx
└── why-this/
    └── page.tsx

components/
├── brand/
│   ├── brand-mark.tsx
│   └── wordmark.tsx
├── layout/
│   ├── site-header.tsx
│   ├── primary-navigation.tsx       # small Client Component
│   ├── mobile-menu.tsx              # small Client Component
│   ├── site-footer.tsx
│   └── skip-link.tsx
├── ui/
│   ├── badge.tsx
│   ├── button.tsx
│   ├── card.tsx
│   ├── container.tsx
│   ├── dialog.tsx                   # Client Component when behavior requires it
│   ├── divider.tsx
│   ├── empty-state.tsx
│   ├── project-selector.tsx
│   ├── section.tsx
│   ├── section-heading.tsx
│   ├── status-pill.tsx
│   └── visually-hidden.tsx
├── access/
│   ├── access-required-card.tsx
│   ├── access-dialog.tsx            # Client Component
│   └── request-access-link.tsx
├── data-catalog/
│   ├── dataset-summary.tsx
│   ├── data-table-shell.tsx
│   ├── data-table-client.tsx        # Client Component
│   ├── pagination.tsx
│   └── table-overflow-hint.tsx
├── source-preview/
│   ├── code-preview-shell.tsx
│   ├── code-explorer-client.tsx     # Client Component
│   ├── file-tree.tsx
│   └── code-block.tsx
└── motion/
    ├── reveal.tsx                   # progressive enhancement only
    └── reduced-motion utilities

content/
├── site.ts
├── navigation.ts
├── projects.ts
├── source-previews.ts
├── pages.ts
└── seo.ts

data/
└── public-datasets/
    ├── README.md
    ├── red-spectrum.csv
    ├── factiiv.csv
    ├── stakkz.csv
    └── myndy.csv

lib/
├── data/
│   ├── csv-reader.server.ts
│   ├── dataset-loader.server.ts
│   ├── dataset-schema.ts
│   └── pagination.ts
├── seo/
│   ├── metadata.ts
│   └── json-ld.ts
├── constants.ts
├── routes.ts
└── utils.ts

types/
├── content.ts
├── dataset.ts
└── project.ts

tests/
├── unit/
└── e2e/
```

The project should keep `app/` focused on routes and route-specific metadata, with reusable UI in `components/`, typed prose/configuration in `content/`, server-only access in `lib/data/`, and public-preview source files outside `public/`. Route groups are unnecessary while every page shares one shell.

## 6. Server and Client Component boundaries

### Server Components by default

- root layout, pages, page introductions, footer, brand mark, cards, summaries, availability grids, Why This content, metadata, JSON-LD, and code block markup;
- CSV filesystem reading, validation, normalization, public-cap enforcement, and selected-project lookup;
- selected source-project lookup and syntax-highlighted markup, if a highlighter is later justified;
- static access-request copy and all SEO content.

### Small Client Components only where needed

- pathname-aware desktop/mobile navigation and menu state;
- Users Data pagination, optional filtering of the selected 500-row subset, accessible locked-page dialog, and dataset-change announcement;
- source file selection and copy-to-clipboard feedback;
- accessible dialogs and carefully bounded reveal behavior.

### Boundary rules

- Client Components receive minimal, explicitly public, serializable view models rather than domain objects.
- `data-table-client.tsx` receives only the chosen project's allowlisted columns and maximum 500 authorized records.
- server modules import `server-only` and are never re-exported through a shared barrel imported by clients.
- no global state provider is required. Local state is preferred; project choice is represented in the URL.
- animations must render meaningful content without JavaScript and then enhance it.

## 7. Reusable component inventory

### Foundations

- `Container`: consistent content widths and responsive gutters.
- `Section` / `SectionHeading`: spacing, eyebrow, heading, description, and optional actions.
- `Button` / `RequestAccessLink`: link-versus-button semantics with primary, secondary, quiet, and locked variants.
- `Card`, `Badge`, `StatusPill`, `Divider`, `VisuallyHidden`, `EmptyState`.

### Shell

- `BrandMark` and `Wordmark`: approved Red Spectrum identity with centralized name.
- `SiteHeader`, `PrimaryNavigation`, `MobileMenu`, `SkipLink`, `SiteFooter`.

### Selection and access

- `ProjectSelector`: renders semantic links for server-selected query state and may expose an enhanced compact control on small screens.
- `AccessRequiredCard`: shared explanation for locked datasets, source, database data, and coupons.
- `AccessDialog`: accessible focus-managed details for page six/full-access attempts.

### Data catalog

- `DatasetSummary`, `DataTableShell`, `DataTableClient`, `Pagination`, `TableOverflowHint`.
- The table remains a semantic `<table>` at every breakpoint; narrow screens use an intentional scroll container rather than replacing table semantics with unrelated cards.

### Source preview

- `CodePreviewShell`, `FileTree`, `CodeBlock`, `CodeExplorerClient`.
- No full IDE/editor package. A read-only `<pre><code>` presentation is sufficient.

## 8. Design-token plan

The visual system should be original while drawing on the reference site's broad qualities: warm white space, confident navy typography, coral accents, restrained warm yellow, rounded actions, and occasional dashed-line motifs.

Tokens live as CSS custom properties in `app/globals.css` and are exposed through Tailwind 4's CSS-first `@theme inline` mapping.

### Token groups

- **Surfaces:** canvas, surface, elevated surface, subtle coral wash, navy inverse.
- **Text:** strong navy, default ink, muted ink, inverse, link.
- **Brand:** coral 50–900 scale, warm yellow accent, navy 50–950 scale.
- **Borders:** subtle, default, strong, focus, danger/locked.
- **Typography:** optimized sans display/body family through `next/font`; Geist Mono for source code; fluid display, h1–h4, body, small, label, and code scales.
- **Space:** a 4px base with named section, container, cluster, and control gaps.
- **Radii:** control, card, panel, pill; avoid arbitrary one-off values.
- **Shadows:** subtle card, lifted interaction, focus ring; no heavy omnipresent shadows.
- **Layout:** compact/content/wide max widths and responsive gutters.
- **Motion:** durations for instant/fast/base/slow, standard/emphasized easing, and distance tokens.
- **Layering:** base, sticky header, popover, overlay, dialog.

The default is a deliberately designed light theme. Do not inherit an automatic dark theme. Focus indicators, selection colors, and contrast are tokenized from the start.

## 9. Typed project and dataset registry

One readonly registry is the source of truth for Red Spectrum, Factiiv, Stakkz, and Myndy. Adding a project means adding one validated entry and its authorized preview assets, not editing multiple page arrays.

Illustrative model:

```ts
type ProjectSlug = "red-spectrum" | "factiiv" | "stakkz" | "myndy";

type Availability = "available" | "coming-soon" | "unavailable";

interface DatasetColumn {
  key: string;
  label: string;
  kind: "text" | "number" | "date" | "status";
  isPublic: true;
}

interface ProjectDefinition {
  slug: ProjectSlug;
  name: string;
  shortName: string;
  description: string;
  accent: "coral" | "navy" | "gold" | "rose";
  dataset: {
    sourceFile: string;
    label: string;
    description: string;
    columns: readonly DatasetColumn[];
    expectedHeaders: readonly string[];
    publicRecordLimit: 500;
    pageSize: 100;
    isSynthetic: boolean;
  };
  sourcePreview: {
    availability: Availability;
    summary: string;
    stack: readonly string[];
    files: readonly CuratedSourceFile[];
  };
  databaseData: SafeAvailabilitySummary;
  coupons: SafeAvailabilitySummary;
}
```

Registry validation must reject duplicate slugs, missing labels, unsafe file references, a limit other than 500, a page size other than 100, and source previews without explicit authorization metadata.

Brand text, navigation labels, page copy, access messaging, contact destination, and SEO defaults live in centralized typed content modules. “Red Spectrum User Data” must not be repeated as an untracked literal throughout components.

## 10. CSV ingestion and validation

### Storage and disclosure

- Store only authorized public preview CSVs under `data/public-datasets/`, never `public/`.
- Every file contains no more than 500 rows and no fields outside the allowlisted public schema.
- Never place a full dataset alongside a public subset with a “private” filename; deployment artifacts and source access can still reveal it.
- If no real files are supplied, generate or add clearly labeled fictional fixtures with no connection to real people or organizations.

### Server-only pipeline

1. Resolve the source from a registry allowlist, never from raw query input.
2. Read with a server-only module using the Node.js filesystem.
3. Parse with a small, standards-compliant CSV parser if quoted fields/newlines must be supported. Do not write a fragile split-on-comma parser.
4. Validate headers against the project's expected schema.
5. Reject duplicate headers, malformed row widths, unsafe/unknown columns, missing identifiers, and files over 500 data rows.
6. Normalize whitespace, dates, numbers, and empty values into a `PublicRecord` view model.
7. Preserve values as text for React rendering; never interpret CSV cells as HTML.
8. Return only allowlisted columns and records.
9. Cache the validated project lookup with the current Cache Components APIs only after confirming filesystem reads and build behavior in Next 16.
10. Surface a safe unavailable/error state without leaking paths, raw parser errors, or file contents.

The loader is tested independently. A release check scans public assets and client chunks for forbidden fixture markers or known secret patterns.

## 11. Selection and pagination behavior

### Project selection

- Default project: Factiiv, unless later owner content specifies otherwise.
- Selector links use `/?project=factiiv` and corresponding slugs. They stay on `/` and do not create dataset routes.
- The server validates the query value against the registry; invalid values fall back to the default project without reflecting untrusted content.
- Only the selected project's maximum 500 records cross into the client boundary.
- The canonical URL remains `/`.

### Pagination

- Page size is fixed at 100.
- Available pages are 1–5, calculated from the actual authorized row count but never exceeding five.
- Pagination is local Client Component state and does not create routes. The default page is 1; switching project resets to page 1.
- Previous and Next have correct disabled states. Numbered controls use `aria-current="page"`.
- Row numbering continues across pages (1–100, 101–200, and so on).
- After a page change, focus moves predictably to the table caption/heading and a polite live region announces the selected project, page, and visible range.
- The table scroll position resets intentionally without scrolling the entire page unexpectedly.

### Locked page six and full access

- A visible locked “6” control and “Complete dataset” action communicate the limit.
- Activation opens an accessible dialog or adjacent disclosure explaining that only 500 records are public and that complete authorized access requires a request/payment process.
- The control never calculates, fetches, imports, or reveals record 501.
- The CTA initially uses a centrally configured contact/request-access destination. It must not pretend payment succeeded or a checkout exists.
- Database and coupon pages reuse the same access language and component family.

## 12. Curated source-code preview architecture

- Each project registry entry contains a short overview, technology list, safe repository-style tree, and a few manually curated files/snippets.
- A curated file contains a display path, language, description, code string, and explicit `authorizedForPublicPreview: true` marker.
- Content review removes secrets, credentials, private URLs, personal information, proprietary algorithms, comments containing sensitive context, and exploitable configuration.
- Full repositories are never copied into `public/`, bundled as archives, traversed dynamically, or referenced by filesystem paths supplied from the browser.
- `?project=<slug>` selects one project's preview on `/source-code`; only that project's snippets are serialized.
- File selection and copy feedback run in a small Client Component. Syntax highlighting should be produced on the server or with lightweight precomputed tokens; do not ship a full editor.
- The complete-source CTA is availability metadata only. Actual delivery is outside the frontend application.

## 13. Responsive strategy

Design mobile-first and verify continuously rather than applying a final shrink pass.

- Core checkpoints: 320, 375, 430, 768, 1024, 1280, and 1440 CSS pixels, plus zoom to 200%.
- Containers use fluid gutters and capped line lengths. Display type uses `clamp()` within tested limits.
- Navigation becomes an accessible menu before labels collide; the primary CTA remains reachable without crowding.
- Project selection uses wrapping links/tabs on wide screens and an accessible compact presentation on narrow screens.
- Tables retain semantic markup inside a labelled horizontal scroll region with a visible overflow cue and sticky first/essential column only if testing proves it usable.
- Source file tree and code preview stack on small screens; code remains horizontally scrollable.
- Availability cards use one, two, or three columns based on available width, not device names.
- Pagination supports compact labels and wrapping without targets dropping below 44px.
- No page-level horizontal overflow, clipped focus rings, or content duplicated solely for breakpoints.

## 14. Motion strategy

Motion communicates state and hierarchy, not decoration for its own sake.

- CSS transitions are preferred for hover, focus, menu, selector indicator, dialog, and card state.
- Initial hero copy may use a short sequence, but meaningful content renders visible in the server HTML and does not wait on JavaScript.
- Table page changes use a restrained opacity/translate transition on the body as a group; do not animate 100 rows independently.
- Code-file changes use a quick crossfade while retaining scroll/focus clarity.
- Decorative dashed motifs can use slow, low-cost SVG/CSS stroke or transform motion sparingly.
- Only `transform` and `opacity` are used for frequent animation; layout properties are avoided.
- `prefers-reduced-motion: reduce` removes nonessential motion, sets durations near zero, and disables smooth scrolling/parallax.
- No scroll hijacking, custom cursor, continuous background video, or content hidden until IntersectionObserver runs.

## 15. SEO architecture

- Root `metadata` supplies an environment-driven `metadataBase`, title template, default description, application name, creator/owner placeholders, robots defaults, and social metadata.
- Each route exports unique static metadata with a descriptive title, summary, canonical, Open Graph fields, and natural keyword coverage.
- `app/sitemap.ts` lists the five canonical routes; query variants are excluded.
- `app/robots.ts` references the sitemap and excludes nothing public by accident.
- The favicon and future Open Graph artwork use the approved Red Spectrum visual identity.
- Server-rendered headings and descriptive copy provide crawlable context; important information is not gated behind interaction.
- JSON-LD uses truthful `WebSite`, `Organization` or `Brand` only after owner identity is confirmed, `CollectionPage`, `Dataset` for genuinely public/synthetic labeled previews, and `BreadcrumbList` where appropriate.
- Structured data is safely serialized and never contains raw untrusted CSV values without validation.
- No keyword stuffing, doorway pages, fake reviews, invented prices, or claims that restricted content is indexed.
- Public data must not include personal/sensitive information for SEO. If later content creates privacy risk, privacy and authorization override indexability.
- A final production domain, organization/legal name, social image copy, and contact details are required before launch.

## 16. Accessibility requirements

Target WCAG 2.2 AA.

- Semantic `header`, `nav`, one `main`, sections, footer, and one clear `h1` per page.
- Unique page titles support Next.js route announcements.
- Skip link, logical DOM/focus order, visible focus, and no keyboard traps.
- `aria-current` for active route, project choice, and pagination where semantically appropriate.
- Mobile menu and dialog support accessible names, Escape, focus containment, initial focus, focus restoration, and background inertness.
- Table has a caption, scoped column headers, meaningful cells, labelled overflow region, and a live update message that does not announce every row.
- Project selection is operable with native link behavior; do not recreate tabs/listboxes unless their full keyboard contract is implemented.
- Color is never the sole status signal. Normal text, large text, controls, borders, and focus indicators meet contrast requirements.
- Touch targets aim for at least 44×44px.
- Copy success, data changes, errors, and locked states have concise screen-reader announcements.
- Decorative SVGs are hidden from assistive technology; meaningful images have useful alternatives.
- Layout works at 200% zoom, text spacing overrides, high contrast, and reduced motion.
- ESLint accessibility rules remain enabled; automated checks supplement keyboard and screen-reader-oriented manual review.

## 17. Performance budget and dependency policy

### Experience targets

- Core Web Vitals field targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile.
- No avoidable layout shifts from fonts, icons, tables, dialogs, or media.
- App-authored initial client JavaScript target: under 50KB gzip per route, excluding the framework runtime; static informational pages should be substantially lower.
- Selected dataset serialized payload target: under 300KB compressed. Column count and cell length must be reviewed if 500 records exceed it.
- No initial download of unselected datasets or unselected source projects.
- No large hero raster, autoplay media, client-side syntax editor, general animation framework, or table framework by default.

### Dependency rules

- Prefer platform, React, Next.js, and Tailwind capabilities already installed.
- Add a CSV parser only if it provides standards-compliant quoting/newline handling with a favorable size/security profile; it remains server-only.
- Add testing tools in the testing phase, not preemptively.
- Every dependency needs a documented purpose, maintenance/security check, bundle-impact review, and proof that a small local implementation would not be safer.
- Import narrowly; avoid client barrels that accidentally pull server modules or large packages into the bundle.
- Use `next/font`, `next/image` for meaningful raster media, static local SVG/CSS decoration, and Next `<Link>` for internal routes.

Production builds, route output, bundle composition, console output, and Lighthouse-style lab checks are release gates. Field monitoring can be added only when an analytics destination and consent requirements are known.

## 18. Testing and visual-QA plan

### Unit tests

- registry uniqueness and required fields;
- allowed project lookup and invalid-slug fallback;
- CSV quoted fields, malformed rows, duplicate/missing headers, unknown columns, normalization, empty file, and 501-row rejection;
- pagination boundaries, row ranges, and project-reset behavior;
- safe JSON-LD serialization;
- metadata/canonical helpers;
- source preview authorization guard.

### Integration/component tests

- project selector URLs and selected state;
- pages 1–5 and locked page six;
- dialog focus lifecycle and announcements;
- source file switching/copy feedback;
- safe availability variants and empty/error states.

### End-to-end tests

Run against a production build where possible:

- all five routes return successful, meaningful HTML;
- Users Data is the default route and Users Data nav is hidden only on `/`;
- project selection changes data on the same pathname;
- 100 rows per page, five-page maximum, and no record 501;
- keyboard navigation, mobile menu, dialogs, and focus restoration;
- source project/file switching;
- no public coupon or database values;
- metadata, canonical, sitemap, robots, JSON-LD, and OG image;
- Cache Components instant-navigation behavior where relevant;
- automated accessibility scan plus manual keyboard checks.

### Visual QA

- Compare all routes at 320×568, 375×812, 430×932, 768×1024, 1024×768, 1280×800, and 1440×900.
- Verify default, hover, focus, active, disabled, selected, loading, empty, malformed, unavailable, locked, dialog, menu, long-content, reduced-motion, and 200%-zoom states.
- Check no page-level overflow, clipped focus, broken wrapping, hydration warnings, console errors, or layout shifts.
- Final gates: formatter if introduced, ESLint, TypeScript/Next type generation, unit tests, E2E tests, `next build`, and a production smoke test.

## 19. Content replacement workflow

1. Replace site-wide brand/contact values in `content/site.ts`, not individual components.
2. Add or update a project only through the typed registry.
3. Place only the reviewed public 500-row CSV in `data/public-datasets/`; run schema, privacy, row-limit, and fixture-marker checks.
4. Map real CSV headers through the project's allowlisted column configuration. Do not render newly discovered columns automatically.
5. Replace placeholder page prose in `content/pages.ts`; keep headings and semantic structure stable unless content requires a deliberate redesign.
6. Add source files only as reviewed snippets in `content/source-previews.ts`, with explicit authorization and secret scanning.
7. Update database/coupon availability metadata without adding restricted values.
8. Configure the production site URL, legal organization name, request-access destination, and social sharing text before SEO sign-off.
9. Re-run the full test, accessibility, performance, metadata, privacy, and visual-QA suite for every content release.

Placeholder and synthetic content should carry internal flags so it can be found before launch. The UI can explain synthetic data professionally, while developer-only notes stay out of visitor copy.

## 20. Security and privacy checklist

- Confirm ownership/license and publication authority for every dataset and snippet.
- Apply data minimization: publish only fields necessary for the stated preview.
- Exclude direct identifiers, sensitive personal data, financial details, credentials, tokens, internal IDs that enable correlation, and any data subject to contractual or regulatory restriction.
- Document provenance, review date, reviewer, allowed fields, and retention expectations outside the public payload.
- Scan repository, build output, source maps, metadata, comments, and public assets for secrets and restricted markers.
- Treat CSV text as untrusted. React escapes text; do not use `dangerouslySetInnerHTML` for data or code.
- Validate/allowlist any link fields before rendering them as URLs.
- JSON-LD is the sole planned raw script payload and must use the documented safe serializer.
- Do not expose filesystem paths or raw parser errors.
- Keep `.env*` ignored; only intentionally public values use `NEXT_PUBLIC_`.
- Consider a restrictive Content Security Policy when final asset/script requirements are known.
- Do not label a frontend dialog or disabled control as access control.
- No checkout, payment claim, account, or download promise exists until a real authorized system is integrated.
- Provide an owner-approved contact/privacy process before accepting access requests or publishing real user data.

## 21. Assumptions and decisions awaiting owner input

- “Red Spectrum User Data” is the approved working brand; the attached Red Spectrum mark is used for the interface logo and favicon.
- Red Spectrum is the default project; Factiiv remains available as a separate project dataset.
- No final production domain, canonical base URL, contact address, payment provider, access workflow, privacy policy, or terms are available.
- No real CSV schema or authorized records have been supplied. Column design remains adaptable, and synthetic fixtures are required until review.
- No source-code snippets or repository publication permissions have been supplied.
- Database and coupon availability details, dates, benefit descriptions, and eligibility rules are placeholders.
- Final Why This copy is pending.
- The Red Spectrum reference informs only broad palette and tone; final identity must remain original and pass owner/trademark review.
- Deployment target is not specified. The plan assumes a Node-compatible Next.js host because Cache Components require the Node.js runtime.
- The intended fulfillment path for paid access is unknown and deliberately outside this frontend-only phase.

## 22. Phase sequencing guardrail

Phase 2 may establish tokens, brand primitives, global styles, and reusable foundations only after re-reading `AGENTS.md` and the relevant local Next.js 16 documentation. It must not silently add real data, full code, a checkout, or a backend. Later feature phases should implement one vertical slice at a time and finish with lint, type, build, accessibility, responsive, and disclosure checks appropriate to that slice.

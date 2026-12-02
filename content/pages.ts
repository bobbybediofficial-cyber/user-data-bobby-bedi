import type { PageIntroduction, WhyThisContent } from "../types/content.ts";

export const pageIntroductions = {
  usersData: {
    eyebrow: "Public data previews",
    title: "Users data, organized with context",
    description:
      "Browse a limited, privacy-reviewed CSV projection for each project.",
  },
  sourceCode: {
    eyebrow: "Curated implementation previews",
    title: "Project source code, carefully selected",
    description:
      "Explore public-safe examples and architecture notes without exposing complete repositories or restricted implementation details.",
  },
  databaseData: {
    eyebrow: "Availability catalog",
    title: "Database packages without public disclosure",
    description:
      "Review which projects have data packages available. Actual records and schemas remain outside the public application.",
  },
  coupons: {
    eyebrow: "Offer availability",
    title: "Coupon access without exposed codes",
    description:
      "See which projects have offers available while coupon values remain outside the public application.",
  },
  whyThis: {
    eyebrow: "Personal account",
    title: "Why this platform exists",
    description:
      "A first-person account of software engineering work and an unresolved payment dispute.",
  },
} as const satisfies Record<string, PageIntroduction>;

export const footerContent = {
  summary: "First, you will receive data for 300k+ users; then, you will pay me $250.",
  privacyNotice:
    "Restricted datasets, complete source code, and private database exports are not included. Coupon values shown in this local demo are dummy data.",
} as const;

export const databaseDataContent = {
  disclosureLabel: "Metadata only",
  disclosure:
    "This catalog describes availability at a high level. It does not connect to a database or contain records, schemas, exports, credentials, or download files.",
  gridEyebrow: "Project availability",
  gridTitle: "A safe view of what may be requested",
  gridDescription:
    "Availability can change during owner review. Labels and dates marked as placeholders must be replaced with approved information before launch.",
  privacyEyebrow: "Trust by deliberate exclusion",
  privacyTitle: "Restricted information stays outside the public application",
  privacyDescription:
    "No visual lock, hidden element, or browser-side check protects private data here. The public site receives only the safe metadata shown on this page; any authorized package is reviewed and delivered separately.",
  excludedItems: [
    "No records or personal information",
    "No table names or schema details",
    "No credentials or connection settings",
    "No embedded exports or downloads",
  ],
} as const;

export const couponsContent = {
  disclosureLabel: "Codes excluded by design",
  disclosure:
    "This catalog shows only whether an offer may be discussed. It contains no coupon values, redemption strings, checkout flow, or payment confirmation.",
  gridEyebrow: "Offer catalog",
  gridTitle: "Availability without exposed coupon values",
  gridDescription:
    "These entries are safe placeholders for future owner-approved details. Availability does not guarantee eligibility, a particular benefit, or successful redemption.",
  guidanceEyebrow: "Before requesting access",
  guidanceTitle: "Every offer needs separate confirmation",
  guidanceDescription:
    "The project owner must confirm the current offer, recipient eligibility, expiration, redemption method, and final terms outside this frontend-only application.",
  guidanceItems: [
    {
      title: "Verification",
      description:
        "Confirm that the offer is current and authorized before relying on it.",
    },
    {
      title: "Eligibility",
      description:
        "Audience, account, location, or purchase requirements may apply and must be reviewed.",
    },
    {
      title: "Expiration",
      description:
        "Placeholder wording is not a valid date; obtain the approved expiration directly.",
    },
    {
      title: "Terms",
      description:
        "Restrictions, exclusions, and redemption steps require owner-approved documentation.",
    },
  ],
} as const;

// PLACEHOLDER EDITORIAL COPY: replace this object with owner-approved language
// while preserving the typed structure consumed by app/why-this/page.tsx.
export const whyThisContent = {
  isPlaceholder: true,
  thesis:
    "For this reason, I have decided to recover my outstanding salary—or payment—by sharing everything related to Bobby Bedi’s business.",
  thesisAttribution: "abdur258rahman258@gmail.com",
  narrativeEyebrow: "The reasoning",
  narrativeTitle: "Context first. Disclosure with boundaries.",
  narrativeDescription:
    "The platform is designed around a simple sequence: organize public material, explain its limits, and provide a responsible path for legitimate requests.",
  chapters: [
    {
      number: "01",
      eyebrow: "Organize",
      title: "Public dataset previews need useful structure",
      paragraphs: [
        "CSV files can be difficult to assess without consistent headings, pagination, project context, and clear descriptions. The catalog turns authorized public samples into a legible starting point.",
        "Presentation is not evidence of completeness. Each preview identifies its public scope so visitors can understand what they are viewing without assuming it represents an entire dataset.",
      ],
    },
    {
      number: "02",
      eyebrow: "Limit",
      title: "Samples stay limited and explicitly authorized",
      paragraphs: [
        "Only material approved for public display belongs in the application. A limited sample can demonstrate organization and relevance while reducing unnecessary disclosure.",
        "Anything outside that approved subset remains outside the site—not hidden in markup, client JavaScript, public assets, or a decorative locked state.",
      ],
    },
    {
      number: "03",
      eyebrow: "Curate",
      title: "Source previews communicate patterns, not repositories",
      paragraphs: [
        "Short, manually reviewed snippets can explain technology choices, module boundaries, and interface patterns without publishing a complete source tree.",
        "Curating each example also creates a review point for secrets, private endpoints, proprietary logic, and other implementation details that should never enter the public build.",
      ],
    },
    {
      number: "04",
      eyebrow: "Exclude",
      title: "Database contents and coupon values stay elsewhere",
      paragraphs: [
        "Database exports may contain sensitive structures or records, while coupon values can carry eligibility and expiration conditions. The public pages therefore describe availability only.",
        "No schema, credential, record, export, redemption value, or concealed code is shipped to the browser. Safe metadata is the product of the page—not a mask over restricted content.",
      ],
    },
    {
      number: "05",
      eyebrow: "Request",
      title: "Access begins with a manual, accountable review",
      paragraphs: [
        "A request opens a conversation about authorization, intended use, scope, delivery, terms, and payment where applicable. This site does not claim to authenticate a requester or complete a transaction.",
        "Approved material should be delivered through an appropriate channel only after the owner confirms the request. The public interface remains a catalog and contact point, not a security boundary.",
      ],
    },
  ],
  principlesEyebrow: "Commitments",
  principlesTitle: "Standards for responsible presentation",
  principlesDescription:
    "These working principles shape what can appear publicly and how future content should be reviewed before publication.",
  principles: [
    {
      number: "01",
      title: "Accuracy",
      description:
        "Describe availability and limitations plainly, and correct outdated public information when identified.",
    },
    {
      number: "02",
      title: "Authorization",
      description:
        "Publish only material the owner is legally and operationally permitted to share.",
    },
    {
      number: "03",
      title: "Privacy",
      description:
        "Minimize public content and exclude personal, sensitive, secret, or unnecessarily identifying information.",
    },
    {
      number: "04",
      title: "Responsible disclosure",
      description:
        "Review previews deliberately and provide a clear route for reporting concerns or requesting corrections.",
    },
  ],
  roadmapEyebrow: "Working roadmap",
  roadmapTitle: "A measured path from foundation to approved catalog",
  roadmapDescription:
    "Each stage depends on deliberate owner review rather than an automatic publication workflow.",
  roadmap: [
    {
      stage: "Now",
      title: "Establish the public boundary",
      description:
        "Use privacy-reviewed projections, curated demonstrations, and explicit availability metadata while content is reviewed.",
    },
    {
      stage: "Next",
      title: "Replace with approved material",
      description:
        "Introduce owner-authorized copy and assets through the centralized content and project registries.",
    },
    {
      stage: "Later",
      title: "Formalize request fulfillment",
      description:
        "Define authenticated delivery, payment, agreements, and audit requirements outside this frontend-only phase.",
    },
  ],
  ctaEyebrow: "Start with context",
  ctaTitle: "Have a legitimate access question?",
  ctaDescription:
    "Use the contact route to describe the project, material, intended use, and scope you want the owner to review. No access or transaction is completed on this site.",
} as const satisfies WhyThisContent;

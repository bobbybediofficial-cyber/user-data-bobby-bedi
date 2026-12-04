import type { AccessCallToAction } from "../types/content.ts";

export const accessContact = {
  email: "abdur258rahman258@gmail.com",
  isPlaceholder: false,
  notice: "Contact by email to discuss delivery and payment.",
} as const;

export const promotionMessage =
  "First, you will receive data for 300k+ users; then, you will pay me $250.";

export const accessCallToAction = {
  label: accessContact.email,
  href: `mailto:${accessContact.email}`,
  title: "Receive the 300k+ user dataset first, then pay $250",
  description: `${promotionMessage} Contact me at ${accessContact.email}.`,
  isPlaceholder: false,
} as const satisfies AccessCallToAction;

export const lockedAccessCopy = {
  dataset: {
    title: "Receive the data first, then pay $250",
    description: promotionMessage,
    ctaLabel: accessContact.email,
  },
  sourceCode: {
    title: "Complete source access is restricted",
    description:
      "Only manually reviewed snippets are public. Complete source code is not shipped with this site.",
    ctaLabel: "Request source access",
  },
  database: {
    title: "Database data is not publicly displayed",
    description:
      "This page presents availability metadata only. It contains no database records, exports, or credentials.",
    ctaLabel: "Request database access",
  },
  coupons: {
    title: "Coupon values are not publicly displayed",
    description:
      "This page presents availability metadata only. Coupon codes are not embedded or visually concealed.",
    ctaLabel: "Request coupon access",
  },
} as const;

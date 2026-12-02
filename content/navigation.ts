import type { NavigationItem } from "../types/content.ts";

export const primaryNavigation = [
  { label: "Users Data", href: "/", description: "Browse public CSV previews" },
  { label: "Project Source Code", href: "/source-code", description: "Explore curated source previews" },
  { label: "Database Data", href: "/database-data", description: "Review database package availability" },
  { label: "Coupons", href: "/coupons", description: "Review coupon availability" },
  { label: "Why This", href: "/why-this", description: "Understand the platform's purpose" },
] as const satisfies readonly NavigationItem[];

export const footerNavigation = primaryNavigation;

"use client";

import { usePathname } from "next/navigation";
import { primaryNavigation } from "@/content/navigation";
import { NavigationLink } from "@/components/layout/navigation-link";

export function PrimaryNavigation() {
  const pathname = usePathname();
  const items = primaryNavigation.filter((item) => !(pathname === "/" && item.href === "/"));

  return (
    <nav aria-label="Primary navigation" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) => (
          <li key={item.href}>
            <NavigationLink item={item} pathname={pathname} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

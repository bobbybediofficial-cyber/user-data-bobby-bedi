"use client";

import Link from "next/link";
import type { NavigationItem } from "@/types/content";
import { cn } from "@/lib/cn";

interface NavigationLinkProps {
  item: NavigationItem;
  mobile?: boolean;
  onNavigate?: () => void;
  pathname: string;
}

export function isActiveRoute(pathname: string, href: NavigationItem["href"]) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavigationLink({ item, mobile = false, onNavigate, pathname }: NavigationLinkProps) {
  const active = isActiveRoute(pathname, item.href);

  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative rounded-control font-semibold text-ink-muted transition-colors duration-150 hover:text-ink-strong",
        mobile ? "flex min-h-14 items-center justify-between px-4 py-3 text-base" : "px-3 py-2 text-sm",
        active && (mobile ? "bg-coral-50 text-coral-800" : "text-ink-strong"),
      )}
      href={item.href}
      onClick={onNavigate}
    >
      <span>{item.label}</span>
      {mobile ? (
        <span aria-hidden="true" className={cn("text-coral-500 transition-transform group-hover:translate-x-0.5", active && "text-coral-700")}>
          &rarr;
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-coral-500 transition-transform duration-200",
            active && "scale-x-100",
          )}
        />
      )}
    </Link>
  );
}

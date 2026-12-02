"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavigationLink } from "@/components/layout/navigation-link";
import { primaryNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previousPathname = useRef(pathname);
  const items = primaryNavigation.filter((item) => !(pathname === "/" && item.href === "/"));

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      setOpen(false);
      previousPathname.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(focusableSelector);
    focusable?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function closeMenu({ restoreFocus = false } = {}) {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }

  return (
    <div className="lg:hidden" data-mobile-menu-open={open}>
      <button
        aria-controls="mobile-navigation-panel"
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-11 items-center justify-center rounded-control border border-border bg-surface text-ink-strong shadow-sm transition-colors hover:border-coral-300 hover:bg-coral-50"
        onClick={() => setOpen((value) => !value)}
        ref={triggerRef}
        type="button"
      >
        <span aria-hidden="true" className="relative block size-5">
          <span className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 top-4 h-0.5 w-5 rounded-full bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </span>
      </button>

      {open
        ? createPortal(
            <div
              className="fixed inset-x-0 bottom-0 top-[var(--fd-header-height)] z-40 bg-navy-950/25 backdrop-blur-[2px]"
              onMouseDown={() => closeMenu({ restoreFocus: true })}
            >
              <div
                aria-label="Mobile navigation"
                aria-modal="true"
                className="ml-auto flex h-full w-full max-w-md flex-col border-l border-border bg-canvas p-5 shadow-float"
                id="mobile-navigation-panel"
                onMouseDown={(event) => event.stopPropagation()}
                ref={panelRef}
                role="dialog"
              >
                <div className="mb-5 flex items-center justify-between border-b border-border-subtle pb-4">
                  <p className="font-display text-lg font-semibold text-ink-strong">Explore {siteConfig.name}</p>
                  <button
                    className="rounded-control px-3 py-2 text-sm font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink-strong"
                    onClick={() => closeMenu({ restoreFocus: true })}
                    type="button"
                  >
                    Close
                  </button>
                </div>
                <nav aria-label="Mobile primary navigation">
                  <ul className="grid gap-1">
                    {items.map((item) => (
                      <li key={item.href}>
                        <NavigationLink item={item} mobile pathname={pathname} />
                      </li>
                    ))}
                  </ul>
                </nav>
                <p className="mt-auto border-t border-border-subtle pt-5 text-sm leading-6 text-ink-muted">
                  Public previews contain only owner-authorized or clearly labeled synthetic material.
                </p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

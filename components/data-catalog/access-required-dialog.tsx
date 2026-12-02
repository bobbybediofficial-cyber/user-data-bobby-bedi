"use client";

import { useEffect, useRef } from "react";
import { buttonClassName } from "@/components/ui/button";
import { promotionMessage } from "@/content/access";

interface AccessRequiredDialogProps {
  ctaHref: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  projectName: string;
}

export function AccessRequiredDialog({
  ctaHref,
  onOpenChange,
  open,
  projectName,
}: AccessRequiredDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      aria-labelledby="access-dialog-title"
      className="m-auto w-[min(92vw,38rem)] rounded-panel border border-border bg-surface p-0 text-ink shadow-float backdrop:bg-navy-950/55 backdrop:backdrop-blur-sm"
      onCancel={() => onOpenChange(false)}
      onClose={() => onOpenChange(false)}
      ref={dialogRef}
    >
      <div className="border-t-4 border-coral-500 p-6 sm:p-9">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-label font-bold uppercase tracking-[0.12em] text-coral-700">
              Receive first, then pay $250
            </p>
            <h2
              className="mt-3 text-heading-3 font-semibold"
              id="access-dialog-title"
            >
              Request complete dataset access
            </h2>
          </div>
          <button
            aria-label="Close access dialog"
            className="grid size-10 shrink-0 place-items-center rounded-control border border-border text-xl text-ink-muted hover:bg-surface-muted hover:text-ink-strong"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            ×
          </button>
        </div>
        <p className="mt-5 leading-7 text-ink-muted">
          The public {projectName} preview ends at 500 records. Additional data
          is not included in this site or browser bundle.
        </p>
        <div className="mt-5 rounded-card border border-gold-200 bg-gold-50 p-4 text-sm leading-6 text-gold-700">
          {promotionMessage}
        </div>
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            className={buttonClassName({ variant: "secondary" })}
            onClick={() => onOpenChange(false)}
            type="button"
          >
            Continue browsing
          </button>
          <a className={buttonClassName()} href={ctaHref}>
            Request access
          </a>
        </div>
      </div>
    </dialog>
  );
}

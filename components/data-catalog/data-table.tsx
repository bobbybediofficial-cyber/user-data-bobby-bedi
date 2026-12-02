import type { RefObject } from "react";
import type { PublicRecord } from "@/types/dataset";

interface DataTableProps {
  records: readonly PublicRecord[];
  rowOffset: number;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
}

export function DataTable({ records, rowOffset, scrollContainerRef }: DataTableProps) {
  if (records.length === 0) {
    return (
      <div className="mt-6 rounded-card border border-dashed border-border-strong bg-surface p-10 text-center">
        <h3 className="text-xl font-semibold">No public records available</h3>
        <p className="mt-2 text-sm text-ink-muted">This authorized preview does not currently contain any displayable rows.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink-muted sm:hidden" id="table-overflow-hint">
        <span aria-hidden="true">↔</span> Swipe horizontally to view every column
      </p>
      <div aria-describedby="table-overflow-hint" aria-label="Public dataset table. Scroll vertically and horizontally to review records." className="max-h-[34rem] overflow-auto overscroll-contain rounded-card border border-border bg-surface shadow-card sm:max-h-[38rem]" ref={scrollContainerRef} role="region" tabIndex={0}>
        <table className="w-full min-w-[142rem] border-collapse text-left text-sm">
          <caption className="sr-only">One hundred CSV contact records</caption>
          <thead className="sticky top-0 z-10 bg-navy-900 text-white shadow-[0_1px_0_rgb(255_255_255_/_0.12)]">
            <tr>
              {[
                "Row",
                "Contact Id",
                "First Name",
                "Last Name",
                "Phone",
                "Email",
                "Business Name",
                "Created",
                "Last Activity",
                "Tags",
              ].map((heading) => (
                <th className="whitespace-nowrap border-b border-navy-800 px-4 py-4 text-xs font-bold uppercase tracking-[0.08em] first:pl-5" key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {records.map((record, index) => (
              <tr className="align-top transition-colors odd:bg-surface even:bg-surface-muted/45 hover:bg-coral-50/70" key={record.id}>
                <th className="whitespace-nowrap px-4 py-4 pl-5 font-mono text-xs font-medium text-ink-subtle" scope="row">{rowOffset + index + 1}</th>
                <td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-semibold text-ink-strong">{record.id}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-strong">{record.firstName}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-strong">{record.lastName}</td>
                <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-ink-muted">{record.phone}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{record.email}</td>
                <td className="min-w-72 px-4 py-4 font-semibold text-ink-strong">{record.businessName}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{record.createdAt}</td>
                <td className="min-w-56 whitespace-nowrap px-4 py-4 text-ink-muted">{record.lastActivity}</td>
                <td className="min-w-[34rem] max-w-[42rem] px-4 py-3 text-ink-muted">
                  <div aria-label={`Tags for ${record.firstName} ${record.lastName}`} className="h-20 overflow-y-auto rounded-control bg-surface-muted/70 px-3 py-2 text-xs leading-5" role="region" tabIndex={0}>{record.tags}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

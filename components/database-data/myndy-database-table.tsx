import type { MyndyPublicDatabaseRecord } from "@/lib/database/myndy-public-records";

interface MyndyDatabaseTableProps {
  records: readonly MyndyPublicDatabaseRecord[];
}

function formatMoney(value: number | null, currency: string) {
  if (value === null) return "—";
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(value);
  } catch {
    return `${value} ${currency.toUpperCase()}`;
  }
}

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(date);
}

export function MyndyDatabaseTable({ records }: MyndyDatabaseTableProps) {
  if (records.length === 0) {
    return <div className="rounded-card border border-dashed border-border-strong bg-surface p-10 text-center"><p className="font-semibold text-ink-strong">No displayable Myndy records were found.</p></div>;
  }

  return (
    <div>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-heading-3 font-semibold text-ink-strong">Myndy</h2>
        <p className="text-sm font-semibold text-ink-muted">{records.length} records</p>
      </div>
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink-muted sm:hidden"><span aria-hidden="true">↔</span> Swipe to view every column</p>
      <div aria-label="Myndy database data table. Scroll vertically and horizontally to review records." className="max-h-[36rem] overflow-auto overscroll-contain rounded-card border border-border bg-surface shadow-card sm:max-h-[42rem]" role="region" tabIndex={0}>
        <table className="w-full min-w-[106rem] border-collapse text-left text-sm">
          <caption className="sr-only">Myndy database transaction records with sensitive fields excluded</caption>
          <thead className="sticky top-0 z-10 bg-navy-900 text-white shadow-[0_1px_0_rgb(255_255_255_/_0.12)]">
            <tr>
              {["Row", "Status", "Product", "Plan", "Items", "Currency", "Amount", "Subtotal", "Discount", "Final amount", "Created", "Payment date"].map((heading) => (
                <th className="whitespace-nowrap border-b border-navy-800 px-4 py-4 text-xs font-bold uppercase tracking-[0.08em] first:pl-5" key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {records.map((record, index) => (
              <tr className="align-top odd:bg-surface even:bg-surface-muted/45 hover:bg-coral-50/70" key={record.publicId}>
                <th className="whitespace-nowrap px-4 py-4 pl-5 font-mono text-xs font-medium text-ink-subtle" scope="row">{index + 1}</th>
                <td className="whitespace-nowrap px-4 py-4"><span className="rounded-pill bg-navy-50 px-2.5 py-1 text-xs font-bold capitalize text-navy-700">{record.status}</span></td>
                <td className="min-w-48 px-4 py-4 font-semibold text-ink-strong">{record.productName}</td>
                <td className="whitespace-nowrap px-4 py-4 capitalize text-ink-muted">{record.plan}</td>
                <td className="min-w-72 px-4 py-4 text-ink-muted">{record.items || "—"}</td>
                <td className="whitespace-nowrap px-4 py-4 font-mono text-xs uppercase text-ink-muted">{record.currency}</td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-ink-strong">{formatMoney(record.amount, record.currency)}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatMoney(record.subtotal, record.currency)}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatMoney(record.discountAmount, record.currency)}</td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-ink-strong">{formatMoney(record.finalAmount, record.currency)}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatDate(record.createdAt)}</td>
                <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatDate(record.paymentDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

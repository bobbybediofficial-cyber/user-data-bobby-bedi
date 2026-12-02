import type { HighlightedLine } from "@/lib/source-preview/highlight";
import { cn } from "@/lib/cn";

interface CodeViewerProps {
  fileName: string;
  language: string;
  lines: readonly HighlightedLine[];
  onCopy: () => void;
  copyStatus: string;
}

const tokenClasses = {
  comment: "text-navy-300",
  keyword: "text-coral-300",
  number: "text-gold-300",
  plain: "text-navy-50",
  string: "text-[#a8e6cf]",
} as const;

export function CodeViewer({ copyStatus, fileName, language, lines, onCopy }: CodeViewerProps) {
  return (
    <div className="min-w-0 bg-navy-950">
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-semibold text-white">{fileName}</p>
          <p className="mt-0.5 text-xs uppercase tracking-[0.1em] text-navy-300">{language}</p>
        </div>
        <div className="flex items-center gap-3">
          <span aria-live="polite" className="text-xs font-semibold text-gold-300">{copyStatus}</span>
          <button aria-label={`Copy ${fileName} snippet`} className="min-h-10 rounded-control border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10" onClick={onCopy} type="button">Copy snippet</button>
        </div>
      </div>
      <pre aria-label={`${fileName} read-only code`} className="max-h-[38rem] overflow-auto p-0 font-mono text-[0.8125rem] leading-6" tabIndex={0}>
        <code className="block min-w-max py-4">
          {lines.map((line) => (
            <span className="grid grid-cols-[3.5rem_1fr] px-4 hover:bg-white/[0.035] sm:px-5" key={line.number}>
              <span aria-hidden="true" className="select-none border-r border-white/10 pr-4 text-right text-navy-500">{line.number}</span>
              <span className="whitespace-pre pl-4">
                {line.tokens.map((token, index) => <span className={cn(tokenClasses[token.kind])} key={`${line.number}-${index}`}>{token.value}</span>)}
                {line.tokens.length === 1 && line.tokens[0].value === "" ? "\n" : null}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

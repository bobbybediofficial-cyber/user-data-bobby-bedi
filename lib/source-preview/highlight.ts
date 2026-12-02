import type { SourcePreviewLanguage } from "../../types/project.ts";

export type HighlightTokenKind = "comment" | "keyword" | "number" | "plain" | "string";

export interface HighlightToken {
  kind: HighlightTokenKind;
  value: string;
}

export interface HighlightedLine {
  number: number;
  tokens: readonly HighlightToken[];
}

const keywordPattern = /\b(?:as|async|await|const|default|else|export|extends|false|from|function|if|import|interface|let|new|null|return|true|type)\b/;
const tokenPattern = /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b(?:as|async|await|const|default|else|export|extends|false|from|function|if|import|interface|let|new|null|return|true|type)\b)/g;

function tokenKind(value: string, language: SourcePreviewLanguage): HighlightTokenKind {
  if (value.startsWith("//")) return "comment";
  if (/^["'`]/.test(value)) return "string";
  if (/^\d/.test(value)) return "number";
  if (language !== "css" && keywordPattern.test(value)) return "keyword";
  return "plain";
}

export function highlightSnippet(code: string, language: SourcePreviewLanguage): HighlightedLine[] {
  return code.split("\n").map((line, index) => {
    const tokens: HighlightToken[] = [];
    let cursor = 0;

    for (const match of line.matchAll(tokenPattern)) {
      const position = match.index ?? 0;
      if (position > cursor) tokens.push({ kind: "plain", value: line.slice(cursor, position) });
      tokens.push({ kind: tokenKind(match[0], language), value: match[0] });
      cursor = position + match[0].length;
    }

    if (cursor < line.length) tokens.push({ kind: "plain", value: line.slice(cursor) });
    if (tokens.length === 0) tokens.push({ kind: "plain", value: "" });

    return { number: index + 1, tokens };
  });
}

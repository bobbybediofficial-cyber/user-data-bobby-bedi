export class CsvParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CsvParseError";
  }
}

export interface ParsedCsv {
  headers: string[];
  rows: string[][];
}

function isBlankRow(row: readonly string[]) {
  return row.length === 1 && row[0].trim() === "";
}

export function parseCsv(input: string): ParsedCsv {
  const source = input.replace(/^\uFEFF/, "");

  if (source.trim() === "") {
    return { headers: [], rows: [] };
  }

  const parsedRows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  let rowJustEnded = false;

  const finishField = () => {
    row.push(field);
    field = "";
  };

  const finishRow = () => {
    finishField();
    parsedRows.push(row);
    row = [];
    rowJustEnded = true;
  };

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];

    if (inQuotes) {
      if (character === '"') {
        if (source[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += character;
      }
      rowJustEnded = false;
      continue;
    }

    if (character === '"') {
      if (field.length > 0) {
        throw new CsvParseError("Unexpected quote inside an unquoted CSV field.");
      }
      inQuotes = true;
      rowJustEnded = false;
      continue;
    }

    if (character === ",") {
      finishField();
      rowJustEnded = false;
      continue;
    }

    if (character === "\n") {
      finishRow();
      continue;
    }

    if (character === "\r") {
      if (source[index + 1] === "\n") {
        index += 1;
      }
      finishRow();
      continue;
    }

    field += character;
    rowJustEnded = false;
  }

  if (inQuotes) {
    throw new CsvParseError("CSV contains an unterminated quoted field.");
  }

  if (!rowJustEnded || row.length > 0 || field.length > 0) {
    finishRow();
  }

  const meaningfulRows = parsedRows.filter((candidate) => !isBlankRow(candidate));
  const [headerRow = [], ...rows] = meaningfulRows;

  return {
    headers: headerRow.map((header) => header.trim()),
    rows,
  };
}

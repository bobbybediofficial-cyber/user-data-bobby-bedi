import { MAX_PUBLIC_RECORDS, PUBLIC_PAGE_SIZE } from "./dataset-schema.ts";

export { PUBLIC_PAGE_SIZE };
export const MAX_PUBLIC_PAGES = MAX_PUBLIC_RECORDS / PUBLIC_PAGE_SIZE;

export function getPaginationState(currentPage: number, totalPages = MAX_PUBLIC_PAGES) {
  const page = Math.min(Math.max(Math.trunc(currentPage) || 1, 1), totalPages);

  return {
    page,
    canGoPrevious: page > 1,
    canGoNext: page < totalPages,
    isLockedRequest: currentPage > MAX_PUBLIC_PAGES,
  };
}

export function getPublicPage<T>(
  records: readonly T[],
  requestedPage: number,
) {
  const totalPages = Math.min(
    MAX_PUBLIC_PAGES,
    Math.max(1, Math.ceil(records.length / PUBLIC_PAGE_SIZE)),
  );
  const page = Math.min(Math.max(Math.trunc(requestedPage) || 1, 1), totalPages);
  const startIndex = (page - 1) * PUBLIC_PAGE_SIZE;

  return {
    page,
    totalPages,
    startIndex,
    endIndex: Math.min(startIndex + PUBLIC_PAGE_SIZE, records.length),
    records: records.slice(startIndex, startIndex + PUBLIC_PAGE_SIZE),
  };
}

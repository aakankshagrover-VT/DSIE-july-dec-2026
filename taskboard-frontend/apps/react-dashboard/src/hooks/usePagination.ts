import { useMemo, useState } from "react";

interface UsePaginationOptions {
  initialPage?: number;
  pageSize: number;
}

export function usePagination<T>(
  items: readonly T[],
  options: UsePaginationOptions,
) {
  const [page, setPage] = useState(options.initialPage ?? 1);

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / options.pageSize));

  const currentPage = Math.min(page, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * options.pageSize;

    return items.slice(start, start + options.pageSize);
  }, [items, currentPage, options.pageSize]);

  return {
    page: currentPage,
    pageSize: options.pageSize,
    total,
    totalPages,
    paginatedItems,
    setPage,
  };
}

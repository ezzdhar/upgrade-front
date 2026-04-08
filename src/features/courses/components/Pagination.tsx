"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { cn } from "@/core/lib/utils";

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
}

export function Pagination({
  currentPage,
  lastPage,
  total,
  perPage,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  if (lastPage <= 1) return null;

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    router.replace(`${pathname}?${params.toString()}`);
  };

  // Build visible page numbers with ellipsis
  const getPages = (): (number | "...")[] => {
    if (lastPage <= 7) return Array.from({ length: lastPage }, (_, i) => i + 1);

    const pages: (number | "...")[] = [1];

    if (currentPage > 3) pages.push("...");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(lastPage - 1, currentPage + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < lastPage - 2) pages.push("...");
    pages.push(lastPage);

    return pages;
  };

  const from = (currentPage - 1) * perPage + 1;
  const to = Math.min(currentPage * perPage, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 pt-8 border-t border-(--border)">
      {/* Count info */}
      <p className="text-sm text-(--text-muted) font-medium">
        Showing{" "}
        <span className="font-bold text-(--text-d1)">
          {from}–{to}
        </span>{" "}
        of <span className="font-bold text-(--text-d1)">{total}</span> courses
      </p>

      {/* Page buttons */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center border border-(--border) transition-all",
            currentPage === 1
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary)",
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Pages */}
        {getPages().map((page, i) =>
          page === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="w-10 h-10 flex items-center justify-center text-(--text-muted) font-bold"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold border transition-all",
                page === currentPage
                  ? "bg-(--primary) text-white border-(--primary) shadow-lg shadow-purple-200"
                  : "border-(--border) text-(--text-d2) hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary)",
              )}
              aria-label={`Go to page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          ),
        )}

        {/* Next */}
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === lastPage}
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center border border-(--border) transition-all",
            currentPage === lastPage
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary)",
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

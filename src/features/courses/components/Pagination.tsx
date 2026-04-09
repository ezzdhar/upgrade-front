"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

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
  const { t } = useTranslation("courses");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  if (lastPage <= 1) return null;

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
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
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 py-8 border-t border-(--border)">
      {/* Count info */}
      <p className="text-sm text-(--text-muted) font-medium">
        {t("pagination.showing") || "Showing"}{" "}
        <span className="font-bold text-(--text-d1)">
          {from}–{to}
        </span>{" "}
        {t("pagination.of") || "of"}{" "}
        <span className="font-bold text-(--text-d1)">{total}</span>{" "}
        {t("pagination.results") || "results"}
      </p>

      {/* Page buttons */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            "w-11 h-11 rounded-xl flex items-center justify-center border border-(--border) transition-all",
            currentPage === 1
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary) active:scale-95",
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Pages */}
        <div className="flex items-center gap-1.5">
          {getPages().map((page, i) =>
            page === "..." ? (
              <span
                key={`ellipsis-${i}`}
                className="w-8 h-11 flex items-center justify-center text-(--text-muted) font-bold"
              >
                …
              </span>
            ) : (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={cn(
                  "w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold border transition-all active:scale-95",
                  page === currentPage
                    ? "bg-(--primary) text-white border-(--primary) shadow-md shadow-(--primary)/20"
                    : "border-(--border) text-(--text-d2) hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary)",
                )}
                aria-label={`Go to page ${page}`}
                aria-current={page === currentPage ? "page" : undefined}
              >
                {page}
              </button>
            ),
          )}
        </div>

        {/* Next */}
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === lastPage}
          className={cn(
            "w-11 h-11 rounded-xl flex items-center justify-center border border-(--border) transition-all",
            currentPage === lastPage
              ? "opacity-30 cursor-not-allowed"
              : "hover:bg-(--p-l5) hover:border-(--primary) hover:text-(--primary) active:scale-95",
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

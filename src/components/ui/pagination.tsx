"use client";

import React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const { t, i18n } = useTranslation("instructors");
  const isRtl = i18n.language === "ar";

  const getPageNumbers = () => {
    const pages = [];
    const showMax = 5;

    if (totalPages <= showMax + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= showMax - 2) {
        for (let i = 1; i <= showMax; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - showMax + 3) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - showMax + 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <nav
      className={cn("flex items-center justify-center gap-2", className)}
      aria-label="Pagination"
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-12 h-12 flex items-center justify-center rounded-xl border border-(--border) text-(--text-muted) hover:bg-(--bg-warm) transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <PrevIcon className="w-5 h-5" />
      </button>

      {getPageNumbers().map((page, index) => {
        if (page === "...") {
          return (
            <div
              key={`ellipsis-${index}`}
              className="w-12 h-12 flex items-center justify-center text-(--text-muted)"
            >
              <MoreHorizontal className="w-5 h-5" />
            </div>
          );
        }

        const isCurrent = page === currentPage;

        return (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page as number)}
            className={cn(
              "w-12 h-12 flex items-center justify-center rounded-xl border text-base font-bold transition-all",
              isCurrent
                ? "border-[#2F215B] text-[#2F215B] bg-[#F9F7FF]"
                : "border-(--border) text-(--text-muted) hover:bg-(--bg-warm)",
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-12 h-12 flex items-center justify-center rounded-xl border border-(--border) text-(--text-muted) hover:bg-(--bg-warm) transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <NextIcon className="w-5 h-5" />
      </button>
    </nav>
  );
}

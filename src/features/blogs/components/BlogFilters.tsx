"use client";

import React from "react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface BlogFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function BlogFilters({
  activeCategory,
  onCategoryChange,
}: BlogFiltersProps) {
  const { t } = useTranslation("blogs");

  const categories = [
    { id: "all", label: t("filters.all") },
    { id: "engineering", label: t("filters.engineering") },
    { id: "tutorials", label: t("filters.tutorials") },
    { id: "tools", label: t("filters.tools") },
    { id: "projects", label: t("filters.projects") },
    { id: "career", label: t("filters.career") },
    { id: "software", label: t("filters.software") },
  ];

  return (
    <section className="pb-12 bg-white sticky top-20 z-20 shadow-xs border-b border-(--border)/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                "whitespace-nowrap px-6 py-3 rounded-xl font-bold transition-all border",
                activeCategory === cat.id
                  ? "bg-[#2D264B] text-white border-[#2D264B] shadow-md shadow-[#2D264B]/20"
                  : "bg-white text-(--text-d2) border-(--border) hover:bg-(--bg-warm)",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

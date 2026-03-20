"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface FilterSectionProps {
  title: string;
  count?: number;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const FilterSection = ({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-(--border) py-5 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left group"
      >
        <span className="text-lg font-bold text-(--text-d1) group-hover:text-(--primary) transition-colors">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "w-5 h-5 text-(--text-muted) transition-transform duration-300",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen
            ? "grid-rows-[1fr] mt-4 opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden space-y-3">{children}</div>
      </div>
    </div>
  );
};

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCategories } from "@/features/courses/hooks/useCategories";

export function CoursesFilterSideBar() {
  const { t } = useTranslation("courses");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { data: categories, isLoading: catLoading } = useCategories({
    per_page: 50,
  });

  const [price, setPrice] = useState(100);

  const toggleFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const isActive = (key: string, value: string) =>
    searchParams.get(key) === value;

  return (
    <aside className="w-full lg:w-80 flex flex-col bg-white border border-(--border) rounded-2xl p-6 shadow-sm sticky top-24">
      <div className="flex items-center justify-between pb-6 border-b border-(--border)">
        <h3 className="text-xl font-bold text-(--text-d1)">
          {t("filters.title")}
        </h3>
        <button
          onClick={() => router.replace(pathname)}
          className="text-sm font-medium text-(--primary) hover:underline"
        >
          {t("filters.resetBtn")}
        </button>
      </div>

      <div className="flex flex-col">
        {/* Categories */}
        <FilterSection title={t("filters.categories")}>
          {catLoading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-5 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : (
            categories?.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isActive("category_id", String(cat.id))}
                    onChange={() => toggleFilter("category_id", String(cat.id))}
                    className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                  />
                  <span
                    className={cn(
                      "text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors",
                      isActive("category_id", String(cat.id)) &&
                        "text-(--primary)",
                    )}
                  >
                    {cat.name}
                  </span>
                </div>
              </label>
            ))
          )}
        </FilterSection>

        {/* Level */}
        <FilterSection title={t("filters.level")}>
          {["beginner", "intermediate", "advanced"].map((lvl) => (
            <label
              key={lvl}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isActive("level", lvl)}
                  onChange={() => toggleFilter("level", lvl)}
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span
                  className={cn(
                    "text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors",
                    isActive("level", lvl) && "text-(--primary)",
                  )}
                >
                  {t(`filters.levels.${lvl}`)}
                </span>
              </div>
            </label>
          ))}
        </FilterSection>

        {/* Price */}
        <FilterSection title={t("filters.price")}>
          <div className="space-y-4">
            {["all", "free", "paid"].map((p) => (
              <label
                key={p}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="price-filter"
                  checked={
                    isActive("price_type", p) ||
                    (p === "all" && !searchParams.get("price_type"))
                  }
                  onChange={() => toggleFilter("price_type", p)}
                  className="w-5 h-5 border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {t(`filters.prices.${p}`)}
                </span>
              </label>
            ))}

            <div className="pt-4 px-1">
              <div className="flex justify-between text-xs font-bold text-(--text-muted) mb-3">
                <span>$0</span>
                <span>$500+</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value))}
                className="w-full h-1.5 bg-(--bg-l1) rounded-lg appearance-none cursor-pointer accent-(--primary)"
              />
              <p className="text-center text-sm font-bold text-(--primary) mt-3">
                {t("filters.prices.upTo")} ${price}
              </p>
            </div>
          </div>
        </FilterSection>
      </div>
    </aside>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCategories, useSubCategories } from "@/features/courses/hooks/useCategories";

// ─────────────────────────────────────────────
// Collapsible Section
// ─────────────────────────────────────────────

interface FilterSectionProps {
  title: string;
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
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen
            ? "grid-rows-[1fr] mt-4 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden space-y-3">{children}</div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// FilterCheckbox
// ─────────────────────────────────────────────

interface FilterCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

const FilterCheckbox = ({ label, checked, onChange }: FilterCheckboxProps) => (
  <label className="flex items-center justify-between group cursor-pointer">
    <div className="flex items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
      />
      <span
        className={cn(
          "text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors",
          checked && "text-(--primary)"
        )}
      >
        {label}
      </span>
    </div>
  </label>
);

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

const FORMATS = [
  { value: "recorded", labelKey: "filters.formats.recorded" },
  { value: "onsite", labelKey: "filters.formats.onsite" },
  { value: "private_live", labelKey: "filters.formats.privateLive" },
  { value: "public_live", labelKey: "filters.formats.publicLive" },
] as const;

const LEVELS = ["beginner", "intermediate", "advanced"] as const;
const PRICE_TYPES = ["all", "free", "paid"] as const;

export function CoursesFilterSideBar() {
  const { t } = useTranslation("courses");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // Categories
  const { data: categories, isLoading: catLoading } = useCategories({
    per_page: 50,
  });

  // Sub-categories (activated when a category is selected)
  const selectedCategoryId = searchParams.get("category_id");
  const { data: subCategories, isLoading: subCatLoading } = useSubCategories({
    parent_id: selectedCategoryId || "",
    per_page: 50,
  });

  // ─── URL helpers ───────────────────────────────────────────
  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", "1"); // reset to page 1 on filter change
    
    // If changing category, reset sub-category
    if (key === "category_id") {
      params.delete("sub_category_id");
    }

    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const isActive = (key: string, value: string) =>
    searchParams.get(key) === value;

  const resetAll = () => router.replace(pathname);

  return (
    <aside className="w-full lg:w-80 flex flex-col bg-white border border-(--border) rounded-2xl p-6 shadow-sm sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-(--border)">
        <h3 className="text-xl font-bold text-(--text-d1)">
          {t("filters.title")}
        </h3>
        <button
          onClick={resetAll}
          className="text-sm font-medium text-(--primary) hover:underline"
        >
          {t("filters.resetBtn")}
        </button>
      </div>

      <div className="flex flex-col">

        {/* ── Categories ─────────────────────────────── */}
        <FilterSection title={t("filters.categories")}>
          {catLoading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-5 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : (
            categories?.map((cat) => (
              <FilterCheckbox
                key={cat.id}
                label={cat.name}
                checked={isActive("category_id", String(cat.id))}
                onChange={() => setParam("category_id", String(cat.id))}
              />
            ))
          )}
        </FilterSection>

        {/* ── Sub-categories (visible only when a category is selected) ── */}
        {selectedCategoryId && (
          <FilterSection title={t("filters.subCategories") || "Sub-categories"} defaultOpen>
            {subCatLoading ? (
              <div className="space-y-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-5 bg-muted animate-pulse rounded" />
                ))}
              </div>
            ) : subCategories && subCategories.length > 0 ? (
              subCategories.map((sub) => (
                <FilterCheckbox
                  key={sub.id}
                  label={sub.name}
                  checked={isActive("sub_category_id", String(sub.id))}
                  onChange={() => setParam("sub_category_id", String(sub.id))}
                />
              ))
            ) : (
              <p className="text-sm text-(--text-muted) italic">No sub-categories</p>
            )}
          </FilterSection>
        )}

        {/* ── Level ─────────────────────────────────── */}
        <FilterSection title={t("filters.level")}>
          {LEVELS.map((lvl) => (
            <FilterCheckbox
              key={lvl}
              label={t(`filters.levels.${lvl}`)}
              checked={isActive("level", lvl)}
              onChange={() => setParam("level", lvl)}
            />
          ))}
        </FilterSection>

        {/* ── Format ────────────────────────────────── */}
        <FilterSection title={t("filters.format") || "Format"} defaultOpen={false}>
          {FORMATS.map((fmt) => (
            <FilterCheckbox
              key={fmt.value}
              label={t(fmt.labelKey)}
              checked={isActive("format", fmt.value)}
              onChange={() => setParam("format", fmt.value)}
            />
          ))}
        </FilterSection>

        {/* ── Price ─────────────────────────────────── */}
        <FilterSection title={t("filters.price")}>
          {PRICE_TYPES.map((p) => (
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
                onChange={() => setParam("price_type", p)}
                className="w-5 h-5 border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
              />
              <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                {t(`filters.prices.${p}`)}
              </span>
            </label>
          ))}
        </FilterSection>
      </div>
    </aside>
  );
}

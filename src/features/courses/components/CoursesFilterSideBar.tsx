"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import { useCategories } from "@/features/courses/hooks/useCategories";
import { useCourseFilters } from "../hooks/useCourseFilters";
import {
  EDUCATION_STAGES,
  LANGUAGES,
  LEVELS,
  COURSE_FORMAT_VALUES,
} from "../models/course.schema";
import { SubCategory } from "../models/category.schema";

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
    <div className="border-b border-(--border) py-5 last:border-0 overflow-hidden">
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
          "grid transition-[grid-template-rows,margin-top,opacity] duration-300 ease-in-out",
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

// ─────────────────────────────────────────────
// FilterCheckbox
// ─────────────────────────────────────────────

interface FilterCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

const FilterCheckbox = ({ label, checked, onChange }: FilterCheckboxProps) => (
  <label className="flex items-center justify-between group cursor-pointer py-0.5">
    <div className="flex items-center gap-3">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-(--border) transition-all checked:border-(--primary) checked:bg-(--primary) hover:border-(--primary)/50"
        />
        <svg
          className="absolute h-3.5 w-3.5 pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <span
        className={cn(
          "text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors",
          checked && "text-(--primary)",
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

const PRICE_TYPES = ["all", "free", "paid"] as const;

export function CoursesFilterSideBar() {
  const { t } = useTranslation("courses");
  const { setFilter, isActive, resetAll, getParam } = useCourseFilters();

  // Categories
  const { data: categories, isLoading: catLoading } = useCategories({
    per_page: 50,
  });

  const [manuallyToggledCats, setManuallyToggledCats] = useState<number[]>([]);
  const activeCatId = getParam("category_id");
  const activeSubId = getParam("sub_category_id");

  const toggleExpand = (id: number) => {
    // If it was open by URL but not in manual list, we add it to the manual list if we want to close it?
    // Actually, let's keep it simple: manual list stores the "Toggled" state.
    // If it's already in URL, and we click, we want to hide it?

    // Better logic: expandedCats state stores the CURRENT state.
    // We only initialize it once. To avoid the Effect, we can use a key or calculate initial once.
    // But since you want to avoid the effect entirely:
    setManuallyToggledCats((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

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
        {/* ── Features ──────────────────────────────── */}
        <FilterSection title={t("filters.features") || "Features"}>
          <FilterCheckbox
            label={t("filters.feature.popular")}
            checked={isActive("is_popular", "true")}
            onChange={() => setFilter("is_popular", "true")}
          />
          <FilterCheckbox
            label={t("filters.feature.trending")}
            checked={isActive("is_trending", "true")}
            onChange={() => setFilter("is_trending", "true")}
          />
        </FilterSection>

        {/* ── Categories ─────────────────────────────── */}
        <FilterSection title={t("filters.categories")}>
          {catLoading ? (
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-5 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {categories?.map((cat) => {
                // If it's the active category OR has an active sub-category,
                // it should be expanded by default UNLESS the user manually toggled it.
                // Actually, let's use a simpler logic:
                // Start with manual state, and if empty, check URL.

                const isUrlActive =
                  Number(activeCatId) === cat.id ||
                  cat.sub_categories?.some((s) => s.id === Number(activeSubId));

                // If user hasn't interacted, use URL. Otherwise use manual toggle.
                const isExpanded =
                  manuallyToggledCats.length === 0 && isUrlActive
                    ? true
                    : manuallyToggledCats.includes(cat.id);

                const hasSubs =
                  cat.sub_categories && cat.sub_categories.length > 0;

                return (
                  <div key={cat.id} className="flex flex-col">
                    <div className="flex items-center justify-between group">
                      <div className="flex-1">
                        <FilterCheckbox
                          label={cat.name}
                          checked={isActive("category_id", String(cat.id))}
                          onChange={() =>
                            setFilter("category_id", String(cat.id))
                          }
                        />
                      </div>

                      {hasSubs && (
                        <button
                          onClick={() => toggleExpand(cat.id)}
                          className="p-1 rounded-md hover:bg-muted transition-colors"
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-(--text-muted) transition-transform duration-300",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {/* Sub-categories Accordion */}
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out ms-8",
                        isExpanded && hasSubs
                          ? "grid-rows-[1fr] opacity-100 mt-2 mb-3"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden space-y-2.5 border-l-2 border-(--border)/50 ps-4">
                        {cat.sub_categories?.map((sub: SubCategory) => (
                          <FilterCheckbox
                            key={sub.id}
                            label={sub.name}
                            checked={isActive(
                              "sub_category_id",
                              String(sub.id),
                            )}
                            onChange={() =>
                              setFilter("sub_category_id", String(sub.id))
                            }
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </FilterSection>

        {/* ── Level ─────────────────────────────────── */}
        <FilterSection title={t("filters.level")}>
          {LEVELS.map((lvl) => (
            <FilterCheckbox
              key={lvl}
              label={t(`filters.levels.${lvl}`)}
              checked={isActive("level", lvl)}
              onChange={() => setFilter("level", lvl)}
            />
          ))}
        </FilterSection>

        {/* ── Education Stage ───────────────────────── */}
        <FilterSection
          title={t("filters.educationStage") || "Stage"}
          defaultOpen={false}
        >
          {EDUCATION_STAGES.map((stage) => (
            <FilterCheckbox
              key={stage}
              label={t(`filters.stages.${stage}`)}
              checked={isActive("education_stage", stage)}
              onChange={() => setFilter("education_stage", stage)}
            />
          ))}
        </FilterSection>

        {/* ── Format ────────────────────────────────── */}
        <FilterSection
          title={t("filters.format") || "Format"}
          defaultOpen={false}
        >
          {COURSE_FORMAT_VALUES.map((fmt) => (
            <FilterCheckbox
              key={fmt}
              label={t(`filters.modes.${fmt}`)}
              checked={isActive("format", fmt)}
              onChange={() => setFilter("format", fmt)}
            />
          ))}
        </FilterSection>

        {/* ── Language ──────────────────────────────── */}
        <FilterSection title={t("filters.language")} defaultOpen={false}>
          {LANGUAGES.map((lang) => (
            <FilterCheckbox
              key={lang}
              label={t(`filters.languages.${lang}`)}
              checked={isActive("language", lang)}
              onChange={() => setFilter("language", lang)}
            />
          ))}
        </FilterSection>

        {/* ── Price ─────────────────────────────────── */}
        <FilterSection title={t("filters.price")}>
          {PRICE_TYPES.map((p) => (
            <label
              key={p}
              className="flex items-center gap-3 cursor-pointer group py-0.5"
            >
              <div className="relative flex items-center">
                <input
                  type="radio"
                  name="price-filter"
                  checked={
                    isActive("price_type", p) ||
                    (p === "all" && !getParam("price_type"))
                  }
                  onChange={() => setFilter("price_type", p)}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-(--border) transition-all checked:border-(--primary) checked:bg-(--primary) hover:border-(--primary)/50"
                />
                <div className="absolute h-2 w-2 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
              </div>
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

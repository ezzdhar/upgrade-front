"use client";

import React, { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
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

export function CoursesFilterSideBar() {
  const { t } = useTranslation("courses");
  const [price, setPrice] = useState(100);

  const categories = [
    { id: "civil", label: "Civil Engineering", count: 52 },
    { id: "arch", label: "Architectural Engineering", count: 32 },
    { id: "elec", label: "Electrical Engineering", count: 44 },
    { id: "mech", label: "Mechanical Engineering", count: 15 },
    { id: "comm", label: "Communications Engineering", count: 43 },
    { id: "mecha", label: "Mechatronics Engineering", count: 87 },
    { id: "petro", label: "Petroleum Engineering", count: 41 },
    { id: "aviat", label: "Aviation Engineering", count: 30 },
    { id: "agri", label: "Agricultural Engineering", count: 55 },
  ];

  return (
    <aside className="w-full lg:w-80 flex flex-col bg-white border border-(--border) rounded-2xl p-6 shadow-sm sticky top-24">
      <div className="flex items-center justify-between pb-6 border-b border-(--border)">
        <h3 className="text-xl font-bold text-(--text-d1)">
          {t("filters.title")}
        </h3>
        <button className="text-sm font-medium text-(--primary) hover:underline">
          {t("filters.resetBtn")}
        </button>
      </div>

      <div className="flex flex-col">
        {/* Categories */}
        <FilterSection title={t("filters.categories")}>
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {cat.label}
                </span>
              </div>
              <span className="text-xs font-semibold text-(--text-muted)">
                ({cat.count})
              </span>
            </label>
          ))}
          <button className="text-sm font-bold text-(--primary) pt-2 hover:underline">
            {t("filters.showMore")}
          </button>
        </FilterSection>

        {/* Course Mode */}
        <FilterSection title={t("filters.courseMode")}>
          {["recorded", "onSite", "publicLive", "privateLive"].map((mode) => (
            <label
              key={mode}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {t(`filters.modes.${mode}`)}
                </span>
              </div>
              <span className="text-xs font-semibold text-(--text-muted)">
                (44)
              </span>
            </label>
          ))}
        </FilterSection>

        {/* Level */}
        <FilterSection title={t("filters.level")}>
          {["all", "beginner", "intermediate", "advanced"].map((lvl) => (
            <label
              key={lvl}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {t(`filters.levels.${lvl}`)}
                </span>
              </div>
              <span className="text-xs font-semibold text-(--text-muted)">
                (52)
              </span>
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

        {/* Rating */}
        <FilterSection title={t("filters.rating")}>
          {[4.5, 4.0, 3.5, 3.0].map((rate) => (
            <label
              key={rate}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="rating-filter"
                  className="w-5 h-5 border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(rate)
                          ? "text-[#FFD130] fill-[#FFD130]"
                          : "text-(--border)",
                      )}
                    />
                  ))}
                  <span className="text-xs font-bold text-(--text-d3) ml-1">
                    {rate} {t("filters.ratingStars")}
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-(--text-muted)">
                (2,214)
              </span>
            </label>
          ))}
        </FilterSection>
      </div>
    </aside>
  );
}

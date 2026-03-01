"use client";

import React, { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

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

export function InstructorsFilterSideBar() {
  const { t } = useTranslation("instructors");

  const specialties = [
    { id: "design", label: "Design", count: 12 },
    { id: "dev", label: "Development", count: 24 },
    { id: "business", label: "Business", count: 8 },
    { id: "marketing", label: "Marketing", count: 15 },
    { id: "music", label: "Music", count: 5 },
    { id: "photo", label: "Photography", count: 7 },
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
        {/* Specialties */}
        <FilterSection title={t("filters.specialties")}>
          {specialties.map((spec) => (
            <label
              key={spec.id}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {spec.label}
                </span>
              </div>
              <span className="text-xs font-semibold text-(--text-muted)">
                ({spec.count})
              </span>
            </label>
          ))}
          <button className="text-sm font-bold text-(--primary) pt-2 hover:underline">
            {t("filters.showMore")}
          </button>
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
            </label>
          ))}
        </FilterSection>

        {/* Language */}
        <FilterSection title={t("filters.language")}>
          {["Arabic", "English", "French", "Spanish"].map((lang) => (
            <label
              key={lang}
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded border-(--border) text-(--primary) focus:ring-(--primary) cursor-pointer"
                />
                <span className="text-sm font-medium text-(--text-d2) group-hover:text-(--primary) transition-colors">
                  {lang}
                </span>
              </div>
            </label>
          ))}
        </FilterSection>
      </div>
    </aside>
  );
}

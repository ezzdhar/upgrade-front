"use client";

import React from "react";
import { SearchIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function CoursesSearchHeader() {
  const { t } = useTranslation("courses");

  return (
    <div className="flex flex-col gap-6 py-10">
      {/* Title and Search Bar Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-bold text-(--text-d1)">
            {t("search.title")}
          </h2>
          <p className="text-(--text-d3)">{t("search.subtitle")}</p>
        </div>

        <div className="relative w-full md:max-w-md">
          <Input
            placeholder={t("search.placeholder")}
            className="pl-12 h-14 rounded-xl border-(--border) bg-white focus:ring-2 focus:ring-(--primary) transition-all"
          />
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-muted) w-5 h-5" />
        </div>
      </div>

      {/* Active Filters and Sort Row */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-6 bg-white border border-(--border) rounded-2xl shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-(--text-d2)">
            {t("search.activeFilters")}
          </span>
          <Badge
            variant="secondary"
            className="bg-(--p-l5) text-(--primary) hover:bg-(--p-l4) px-3 py-1.5 flex items-center gap-2 border-none rounded-lg"
          >
            Intermediate Level <X className="w-3 h-3 cursor-pointer" />
          </Badge>
          <Badge
            variant="secondary"
            className="bg-(--p-l5) text-(--primary) hover:bg-(--p-l4) px-3 py-1.5 flex items-center gap-2 border-none rounded-lg"
          >
            Architectural Engineering <X className="w-3 h-3 cursor-pointer" />
          </Badge>
          <button className="text-sm font-medium text-(--text-d3) hover:text-(--primary) transition-colors underline-offset-4 hover:underline">
            {t("search.clearAll")}
          </button>
        </div>

        <div className="flex items-center gap-3 self-end lg:self-auto">
          <span className="text-sm font-medium text-(--text-d3) whitespace-nowrap">
            {t("search.sortBy")}
          </span>
          <Select defaultValue="popular">
            <SelectTrigger className="w-[180px] h-11 border-(--border) rounded-xl font-medium focus:ring-(--primary)">
              <SelectValue placeholder={t("search.mostPopular")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">{t("search.mostPopular")}</SelectItem>
              <SelectItem value="newest">{t("search.newest")}</SelectItem>
              <SelectItem value="price-low">
                {t("search.priceLowHigh")}
              </SelectItem>
              <SelectItem value="price-high">
                {t("search.priceHighLow")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

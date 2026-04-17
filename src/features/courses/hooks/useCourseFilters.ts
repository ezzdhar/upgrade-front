"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import { useTranslation } from "@/core/i18n/hooks";
import { Category } from "../models/category.schema";
import { useCategories } from "./useCategories";

export interface ActiveFilter {
  key: string;
  label: string;
}

export const useCourseFilters = () => {
  const { t } = useTranslation("courses");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { data: categories } = useCategories({ per_page: 100 });

  const getLabel = useCallback(
    (key: string, value: string): string => {
      switch (key) {
        case "category_id": {
          const cat = categories?.find((c) => String(c.id) === value);
          return `${t("filters.categories")}: ${cat?.name || value}`;
        }
        case "sub_category_id": {
          // Find sub-category name within categories
          let subName = value;
          (categories as Category[] | undefined)?.forEach((cat) => {
            const sub = cat.sub_categories?.find(
              (s) => String(s.id) === value,
            );
            if (sub) subName = sub.name;
          });
          return `${t("filters.subCategories") || "Sub-category"}: ${subName}`;
        }
        case "level":
          return `${t("filters.level")}: ${t(`filters.levels.${value}`)}`;
        case "format":
          return `${t("filters.format")}: ${t(`filters.modes.${value}`)}`;
        case "price_type":
          return `${t("filters.price")}: ${t(`filters.prices.${value}`)}`;
        case "language":
          return `${t("filters.language")}: ${t(`filters.languages.${value}`)}`;
        case "education_stage":
          return `${t("filters.educationStage")}: ${t(`filters.stages.${value}`)}`;
        case "is_popular":
          return t("filters.feature.popular");
        case "is_trending":
          return t("filters.feature.trending");
        case "search":
          return `${t("search.placeholder")}: ${value}`;
        default:
          return value;
      }
    },
    [categories, t]
  );

  const activeFilters = useMemo(() => {
    const filters: ActiveFilter[] = [];
    const EXCLUDED_KEYS = ["sort", "page", "per_page"];

    searchParams.forEach((value, key) => {
      if (EXCLUDED_KEYS.includes(key)) return;
      if (key === "price_type" && value === "all") return;
      
      filters.push({
        key,
        label: getLabel(key, value),
      });
    });

    return filters;
  }, [searchParams, getLabel]);

  const setFilter = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");

      if (key === "category_id") {
        params.delete("sub_category_id");
      }

      if (value === null || params.get(key) === value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const clearFilter = useCallback(
    (key: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(key);
      params.set("page", "1");
      
      if (key === "category_id") {
        params.delete("sub_category_id");
      }
      
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const resetAll = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const isActive = useCallback(
    (key: string, value: string) => searchParams.get(key) === value,
    [searchParams],
  );

  const getParam = useCallback(
    (key: string) => searchParams.get(key),
    [searchParams],
  );

  return {
    activeFilters,
    setFilter,
    clearFilter,
    resetAll,
    isActive,
    getParam,
  };
};

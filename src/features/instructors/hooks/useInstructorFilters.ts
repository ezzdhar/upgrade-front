"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import { useTranslation } from "@/core/i18n/hooks";

export interface ActiveFilter {
  key: string;
  label: string;
}

export const useInstructorFilters = () => {
  const { t } = useTranslation("instructors");
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const getLabel = useCallback(
    (key: string, value: string): string => {
      switch (key) {
        case "specialty":
          return `${t("filters.specialties")}: ${value}`;
        case "rating":
          return `${t("filters.rating")}: ${value}+ ${t("profile.rating")}`;
        case "language":
          return `${t("filters.language")}: ${value}`;
        case "search":
          return `${t("search.placeholder")}: ${value}`;
        default:
          return value;
      }
    },
    [t]
  );

  const activeFilters = useMemo(() => {
    const filters: ActiveFilter[] = [];
    const EXCLUDED_KEYS = ["sort", "page", "per_page"];

    searchParams.forEach((value, key) => {
      if (EXCLUDED_KEYS.includes(key)) return;
      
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
      
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const resetAll = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return {
    activeFilters,
    setFilter,
    clearFilter,
    resetAll,
    isActive: (key: string, value: string) => searchParams.get(key) === value,
    getParam: (key: string) => searchParams.get(key),
  };
};

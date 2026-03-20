"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BurgerMenuIcon } from "@/components/icons";

import { useCategories } from "@/features/courses/hooks/useCategories";

export function CategoriesBar() {
  const { locale } = useParams();
  const { t } = useTranslation("common");
  const { data: categories, isLoading } = useCategories({
    per_page: 50,
  });

  return (
    <div className="bg-[#111111] text-white py-2 border-t border-white/5">
      <div className="container flex items-center gap-4 overflow-x-auto no-scrollbar py-1">
        {/* All Button with Sheet */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="bg-transparent flex items-center gap-2 border-white/20 text-white hover:bg-white/10 shrink-0"
              disabled={isLoading}
            >
              <BurgerMenuIcon className="w-5 h-5" />
              <span className="text-sm font-semibold">
                {t("categories.all") || "All"}
              </span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side={locale === "ar" ? "right" : "left"}
            className="bg-background"
          >
            <SheetHeader>
              <SheetTitle className="text-left font-bold text-2xl mb-6">
                {t("categories.title") || "Categories"}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-100px)]">
              {categories?.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${locale}/courses?category_id=${cat.id}`}
                  className="px-4 py-3 rounded-md hover:bg-muted transition-colors text-lg font-medium"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Categories List */}
        <nav className="flex items-center gap-7 whitespace-nowrap">
          {categories?.slice(0, 7).map((cat) => (
            <Link
              key={cat.id}
              href={`/${locale}/courses?category_id=${cat.id}`}
              className="text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

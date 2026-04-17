"use client";

import Link from "next/link";
import { useParams, useRouter, usePathname } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BurgerMenuIcon } from "@/components/icons";
import { ChevronDown } from "lucide-react";
import { useCategories } from "@/features/courses/hooks/useCategories";
import { useCourseFilters } from "@/features/courses/hooks/useCourseFilters";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/core/lib/utils";
import { SubCategory } from "@/features/courses/models/category.schema";

export function CategoriesBar() {
  const { locale } = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslation("common");
  const { setFilter, isActive, getParam } = useCourseFilters();
  const { data: categories, isLoading } = useCategories({
    per_page: 50,
  });

  const [open, setOpen] = useState(false);
  const activeCategoryId = getParam("category_id");
  const [expandedCats, setExpandedCats] = useState<number[]>(() => {
    if (activeCategoryId) return [Number(activeCategoryId)];
    return [];
  });

  const handleSelect = (key: string, value: string) => {
    // If not on courses page, navigate there with the filter
    if (!pathname.includes("/courses")) {
      router.push(`/${locale}/courses?${key}=${value}`);
    } else {
      setFilter(key, value);
    }
    setOpen(false);
  };

  const toggleExpand = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedCats((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <div className="bg-[#111111] text-white py-2 border-t border-white/5">
      <div className="container flex items-center gap-4 overflow-x-auto no-scrollbar py-1">
        {/* All Button with Sheet */}
        <Sheet open={open} onOpenChange={setOpen}>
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
            className="bg-background w-[320px] sm:w-[400px] border-none p-0"
          >
            <div className="h-full flex flex-col pt-12">
              <SheetHeader className="px-6 mb-4">
                <SheetTitle
                  className={cn(
                    "font-black text-3xl",
                    locale === "ar" ? "text-right" : "text-left",
                  )}
                >
                  {t("categories.title") || "Categories"}
                </SheetTitle>
              </SheetHeader>

              <nav className="flex-1 overflow-y-auto px-4 custom-scrollbar">
                <div className="space-y-1">
                  {categories?.map((cat) => {
                    const isExpanded = expandedCats.includes(cat.id);
                    const iscatActive = isActive("category_id", String(cat.id));
                    const hasSubs =
                      cat.sub_categories && cat.sub_categories.length > 0;

                    return (
                      <div key={cat.id} className="flex flex-col">
                        <div
                          className={cn(
                            "group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all cursor-pointer",
                            iscatActive
                              ? "bg-(--primary) text-white shadow-lg shadow-(--primary)/20"
                              : "hover:bg-muted",
                          )}
                          onClick={() =>
                            handleSelect("category_id", String(cat.id))
                          }
                        >
                          <span
                            className={cn(
                              "text-base md:text-lg font-bold transition-transform group-active:scale-95",
                              !iscatActive && "text-(--text-d1)",
                            )}
                          >
                            {cat.name}
                          </span>

                          {hasSubs && (
                            <button
                              onClick={(e) => toggleExpand(e, cat.id)}
                              className={cn(
                                "p-2 rounded-lg transition-all",
                                iscatActive
                                  ? "hover:bg-white/20 text-white"
                                  : "hover:bg-muted-foreground/10 text-(--text-muted)",
                              )}
                            >
                              <ChevronDown
                                className={cn(
                                  "w-5 h-5 transition-transform duration-300",
                                  isExpanded && "rotate-180",
                                )}
                              />
                            </button>
                          )}
                        </div>

                        {/* Accordion Content (Subcategories) */}
                        <div
                          className={cn(
                            "grid transition-all duration-300 ease-in-out px-4",
                            isExpanded && hasSubs
                              ? "grid-rows-[1fr] opacity-100 my-2"
                              : "grid-rows-[0fr] opacity-0 pointer-events-none",
                          )}
                        >
                          <div
                            className={cn(
                              "overflow-hidden flex flex-col gap-1",
                              locale === "ar"
                                ? "border-r-2 border-(--border)/30 me-4 pe-4"
                                : "border-l-2 border-(--border)/30 ms-4 ps-4",
                            )}
                          >
                            {cat.sub_categories?.map((sub: SubCategory) => (
                              <button
                                key={sub.id}
                                onClick={() =>
                                  handleSelect("sub_category_id", String(sub.id))
                                }
                                className={cn(
                                  "text-sm md:text-base font-bold py-2.5 px-3 rounded-lg transition-all",
                                  locale === "ar"
                                    ? "text-right hover:-translate-x-1"
                                    : "text-left hover:translate-x-1",
                                  isActive("sub_category_id", String(sub.id))
                                    ? "text-(--primary) bg-(--p-l5)"
                                    : "text-(--text-d2) hover:text-(--primary)",
                                )}
                              >
                                {sub.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </nav>

              {/* Bottom Decoration/Actions */}
              {/* <div className="p-6 bg-(--bg-warm) border-t border-(--border)/40 text-center">
                <p className="text-xs font-black text-(--text-muted) uppercase tracking-widest">
                  Upgrade Platform © 2026
                </p>
              </div> */}
            </div>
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

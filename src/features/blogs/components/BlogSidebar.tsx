"use client";

import React from "react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

export function BlogSidebar() {
  const { t } = useTranslation("blogs");

  const links = [
    { id: "foundations", label: t("detail.sidebar.foundations") },
    { id: "tools", label: t("detail.sidebar.tools") },
    { id: "projects", label: t("detail.sidebar.projects") },
    { id: "thinking", label: t("detail.sidebar.thinking") },
    { id: "skills", label: t("detail.sidebar.skills") },
    { id: "trends", label: t("detail.sidebar.trends") },
    { id: "opportunity", label: t("detail.sidebar.opportunity") },
  ];

  return (
    <aside className="w-full lg:w-80 shrink-0">
      <div className="sticky top-32 space-y-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-(--border)/30 pl-6 rtl:pl-0 rtl:pr-6">
        {links.map((link, idx) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={cn(
              "block text-sm md:text-base font-bold transition-all hover:text-(--primary)",
              idx === 0
                ? "text-[#2D264B] border-l-4 rtl:border-r-4 border-[#2D264B] -ml-[28px] rtl:-mr-[28px] pl-5 rtl:pr-5 py-1"
                : "text-(--text-muted) py-1",
            )}
          >
            {link.label}
          </a>
        ))}
      </div>
    </aside>
  );
}

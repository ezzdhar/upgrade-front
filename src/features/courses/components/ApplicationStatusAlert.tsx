"use client";

import React from "react";
import { Bell } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function ApplicationStatusAlert() {
  const { t } = useTranslation("courses");

  return (
    <div className="group relative overflow-hidden bg-white border border-(--border) rounded-3xl p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-sm transition-all hover:shadow-md">
      {/* Icon */}
      <div className="shrink-0 w-16 h-16 rounded-2xl bg-(--bg-warm) flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
        <Bell className="w-8 h-8 text-(--primary) animate-pulse" />
      </div>

      {/* Content */}
      <div className="flex-1 space-y-2">
        <h3 className="text-xl lg:text-2xl font-black text-(--text-d1)">
          {t("details.recorded.privateLive.application.title")}
        </h3>
        <p className="text-(--text-muted) font-medium leading-relaxed max-w-3xl">
          {t("details.recorded.privateLive.application.desc")}
        </p>

        <div className="h-px w-full bg-(--border) my-4" />

        <p className="text-sm font-bold text-(--text-d2)">
          {t("details.recorded.privateLive.application.eta")}
        </p>
      </div>

      {/* Decorative background element */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-(--primary)/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}

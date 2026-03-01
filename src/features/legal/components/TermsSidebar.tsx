"use client";

import React from "react";
import {
  Lightbulb,
  Monitor,
  UserPlus,
  CreditCard,
  Award,
  FileText,
  Users,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

interface TermsSidebarProps {
  activeId: string;
}

export function TermsSidebar({ activeId }: TermsSidebarProps) {
  const { t } = useTranslation("legal");

  const navItems = [
    {
      id: "introduction",
      icon: Lightbulb,
      label: t("terms.navigation.introduction"),
    },
    {
      id: "useOfPlatform",
      icon: Monitor,
      label: t("terms.navigation.useOfPlatform"),
    },
    {
      id: "courseEnrollment",
      icon: UserPlus,
      label: t("terms.navigation.courseEnrollment"),
    },
    {
      id: "paymentsRefunds",
      icon: CreditCard,
      label: t("terms.navigation.paymentsRefunds"),
    },
    {
      id: "certificates",
      icon: Award,
      label: t("terms.navigation.certificates"),
    },
    {
      id: "intellectualProperty",
      icon: FileText,
      label: t("terms.navigation.intellectualProperty"),
    },
    {
      id: "userConduct",
      icon: Users,
      label: t("terms.navigation.userConduct"),
    },
    { id: "privacy", icon: ShieldCheck, label: t("terms.navigation.privacy") },
    {
      id: "limitationLiability",
      icon: AlertCircle,
      label: t("terms.navigation.limitationLiability"),
    },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-6 sticky top-28 shadow-sm">
      <h3 className="text-xl font-black text-(--text-d1) mb-6 px-2">
        {t("terms.navigation.title")}
      </h3>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                isActive
                  ? "bg-[#2D264B] text-white shadow-md shadow-[#2D264B]/10"
                  : "text-(--text-d2) hover:bg-(--bg-warm) hover:text-(--primary)",
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5",
                  isActive
                    ? "text-white"
                    : "text-(--text-muted) group-hover:text-(--primary)",
                )}
              />
              <span className="text-sm font-bold text-start">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

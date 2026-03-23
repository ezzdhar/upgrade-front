"use client";

import React from "react";
import Image from "next/image";
import { Camera, User, Mail, Lock } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

import { useProfile } from "../hooks/useProfile";

interface ProfileSettingsHeroProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ProfileSettingsHero({
  activeTab,
  onTabChange,
}: ProfileSettingsHeroProps) {
  const { t } = useTranslation("profile");
  const { data: user } = useProfile();

  const tabs = [
    { id: "general", label: t("settings.tabs.general"), icon: User },
    { id: "email", label: t("settings.tabs.email"), icon: Mail },
    { id: "password", label: t("settings.tabs.password"), icon: Lock },
  ];

  return (
    <section className="relative pt-32 pb-10 bg-[#0F0819]">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 grayscale pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#0F0819]/60 to-white" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-white rounded-[32px] border border-(--border) shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex flex-col items-center gap-6">
              {/* Profile Image with Camera */}
              <div className="relative group">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden shadow-lg bg-(--bg-warm)">
                  <Image
                    src={user?.image || "/images/instructor-large.jpg"}
                    alt="Profile"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <button className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-[#2D264B] text-white flex items-center justify-center border-2 border-white shadow-lg hover:scale-110 transition-transform active:scale-95">
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              {/* Name & Role */}
              <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-black text-[#2D264B] mb-2">
                  {user?.name || t("settings.hero.title")}
                </h1>
                <p className="text-lg font-bold text-(--text-d3)">
                  {t("settings.hero.role")}
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-12 border-t border-(--border) pt-6">
              <div className="flex flex-wrap items-center justify-center gap-4 md:gap-12">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={cn(
                      "group flex items-center gap-3 py-3 px-2 border-b-2 transition-all relative",
                      activeTab === tab.id
                        ? "border-[#2D264B] text-[#2D264B]"
                        : "border-transparent text-(--text-d3) hover:text-(--text-d1)",
                    )}
                  >
                    <tab.icon
                      className={cn(
                        "w-5 h-5",
                        activeTab === tab.id
                          ? "text-[#2D264B]"
                          : "text-(--text-muted) group-hover:text-(--text-d1)",
                      )}
                    />
                    <span className="font-black text-base md:text-lg">
                      {tab.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

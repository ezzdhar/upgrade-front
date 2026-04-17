"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Edit3, Share2 } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useProfile } from "../hooks/useProfile";
import { useParams, usePathname } from "next/navigation";
import { cn } from "@/core/lib/utils";

export function UserProfileHero() {
  const { t } = useTranslation("profile");
  const { locale } = useParams<{ locale: string }>();
  const { data: user, isLoading } = useProfile();
  const pathname = usePathname();

  const tabs = [
    { id: "courses", label: t("tabs.myCourses"), href: `/${locale}/profile` },
    {
      id: "favorites",
      label: t("tabs.favorites"),
      href: `/${locale}/profile/favorites`,
    },
  ];

  return (
    <section className="bg-white border-b border-(--border)">
      <div className="container mx-auto px-4 md:px-6 pt-10 pb-0">
        <div className="relative rounded-3xl overflow-hidden border border-(--border) shadow-sm bg-white font-inter mb-10">
          {/* Premium Mesh Gradient Cover */}
          <div className="relative h-48 md:h-72 w-full bg-[#2D264B] overflow-hidden">
            {/* Base Gradient Layer */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(at 0% 0%, #41337A 0, transparent 50%), radial-gradient(at 100% 0%, #635AD9 0, transparent 50%), radial-gradient(at 50% 100%, #2D264B 0, transparent 50%)",
              }}
            />
            {/* Animated-like Noise/Grain Overlay (Optional but premium) */}
            <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')]" />

            {/* Subtle light streak */}
            <div className="absolute -inset-[100%] opacity-30 bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-12" />

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
          </div>

          {/* Profile Content */}
          <div className="px-6 md:px-12 pb-10">
            <div className="relative flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 md:-mt-20">
              {/* Avatar */}
              <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                {isLoading || !user?.image ? (
                  <div className="w-full h-full bg-[#F0EEF8] animate-pulse" />
                ) : (
                  <Image
                    src={user.image}
                    alt={user?.name || "User"}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Name and Info */}
              <div className="flex-1 pt-4 md:pt-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    {isLoading ? (
                      <div className="space-y-2">
                        <div className="h-9 w-56 bg-[#F0EEF8] rounded-lg animate-pulse" />
                        <div className="h-5 w-40 bg-[#F0EEF8] rounded-lg animate-pulse" />
                      </div>
                    ) : (
                      <>
                        <div className="mb-4">
                          <h1 className="text-3xl md:text-5xl font-black text-[#2D264B]">
                            {user?.name}
                          </h1>
                        </div>

                        {/* Contact & Location Info */}
                        <div className="flex flex-wrap items-center gap-6">
                          {user?.full_phone && (
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-[#F0EEF8] flex items-center justify-center">
                                <Phone className="w-4 h-4 text-[#41337A]" />
                              </div>
                              <span className="text-base font-bold text-[#666666]">
                                {user.full_phone}
                              </span>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/${locale}/profile/settings`}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all shadow-lg shadow-[#2D264B]/20"
                    >
                      <Edit3 className="w-4 h-4" />
                      {t("hero.editProfile")}
                    </Link>
                    <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#F6F5FF] text-[#2D264B] border border-(--border) hover:bg-(--bg-warm) transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-8 -mb-px px-4 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={cn(
                  "py-4 text-sm md:text-base font-black transition-all border-b-2 whitespace-nowrap",
                  isActive
                    ? "text-[#2D264B] border-[#2D264B]"
                    : "text-[#999999] border-transparent hover:text-[#2D264B]",
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

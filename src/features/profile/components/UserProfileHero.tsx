"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Edit3, Share2, MapPin } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useProfile } from "../hooks/useProfile";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export function UserProfileHero() {
  const { t } = useTranslation("profile");
  const { locale } = useParams<{ locale: string }>();
  const { data: user, isLoading } = useProfile();

  return (
    <section className="bg-white border-b border-(--border)">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="relative rounded-3xl overflow-hidden border border-(--border) shadow-sm bg-white font-inter">
          {/* Cover Image */}
          <div className="relative h-48 md:h-72 w-full">
            <Image
              src="/images/instructor-cover.jpg"
              alt="Cover"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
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
                    alt={user.name}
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
                          {isLoading ? (
                            <Skeleton className="h-12 w-64 md:h-16 md:w-96 rounded-2xl" />
                          ) : (
                            <h1 className="text-3xl md:text-5xl font-black text-[#2D264B]">
                              {user?.name}
                            </h1>
                          )}
                        </div>

                        <div className="mb-6">
                          {isLoading && <Skeleton className="h-6 w-48 md:h-8 md:w-64" />}
                        </div>

                        {/* Contact & Location Info */}
                        <div className="flex flex-wrap items-center gap-6">
                          {isLoading ? (
                            <div className="flex items-center gap-2">
                              <Skeleton className="w-8 h-8 rounded-lg" />
                              <Skeleton className="h-4 w-32" />
                            </div>
                          ) : (
                            <>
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
                            </>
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
      </div>
    </section>
  );
}

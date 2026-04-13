"use client";

import Image from "next/image";
import { PlayCircle, Star } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface UserCourseCardProps {
  title: string;
  slug: string;
  thumbnail: string;
  instructorName: string;
  instructorAvatar: string;
  completedVideos: number;
  totalVideos: number;
  rating: number;
  description?: string;
  className?: string;
}

export function UserCourseCardSkeleton() {
  return (
    <div className="flex flex-col bg-white rounded-3xl border border-(--border) overflow-hidden">
      <Skeleton className="aspect-16/10 w-full" />
      <div className="p-6 flex flex-col gap-4">
        <Skeleton className="h-6 w-3/4" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <div className="space-y-3 mt-2">
          <div className="flex items-center gap-2">
            <Skeleton className="w-5 h-5 rounded-full" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-1.5 w-full rounded-full" />
        </div>
        <div className="pt-4 border-t border-(--border) flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <Skeleton className="w-8 h-8 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
          <Skeleton className="h-4 w-8" />
        </div>
      </div>
    </div>
  );
}

export function UserCourseCard({
  title,
  slug,
  thumbnail,
  instructorName,
  instructorAvatar,
  completedVideos,
  totalVideos,
  rating,
  description,
  className,
}: UserCourseCardProps) {
  const { t } = useTranslation("profile");
  const { locale } = useParams();
  const progressPercent = (completedVideos / Math.max(totalVideos, 1)) * 100;

  return (
    <Link
      href={`/${locale}/courses/${slug}`}
      className={cn(
        "group flex flex-col bg-white rounded-3xl border border-(--border) overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
        className,
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4">
        <h3 className="text-xl font-black text-[#222222] leading-tight line-clamp-2 h-14">
          {title}
        </h3>

        {description && (
          <p className="text-sm text-[#666666] line-clamp-2 leading-relaxed h-10">
            {description}
          </p>
        )}

        {/* Progress Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#666666]">
            <PlayCircle className="w-5 h-5 text-[#41337A]" />
            <span className="text-sm font-bold">
              {t("myCourses.progress", {
                completed: completedVideos,
                total: totalVideos,
              })}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#FAF9FF] rounded-full overflow-hidden border border-[#EEEEEE]">
            <div
              className="h-full bg-[#41337A] rounded-full transition-all duration-1000"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Footer: Instructor & Rating */}
        <div className="pt-4 border-t border-(--border) flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-(--border) bg-[#F6F5FF]">
              <Image
                src={instructorAvatar}
                alt={instructorName}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-black text-[#444444]">
              {instructorName}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-[#FFD130] fill-[#FFD130]" />
            <span className="text-xs font-black text-[#444444]">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

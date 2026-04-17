"use client";

import React from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";
import { useCourseReviews } from "@/features/courses/hooks/useCourseReviews";
import { ReviewForm } from "./ReviewForm";

interface StudentFeedbackProps {
  slug: string;
  /** reviews_data from CourseDetail: [5star%, 4star%, 3star%, 2star%, 1star%] */
  reviewsData: number[];
  rating: number;
  /** Show review form — only for enrolled users */
  isEnrolled?: boolean;
}

export function StudentFeedback({
  slug,
  reviewsData,
  rating,
  isEnrolled = false,
}: StudentFeedbackProps) {
  const { t } = useTranslation("courses");
  const { data, isLoading } = useCourseReviews(slug, { per_page: 5 });
  const reviews = data?.reviews ?? [];

  // reviewsData = [5star%, 4star%, 3star%, 2star%, 1star%]
  const ratingBars = [5, 4, 3, 2, 1].map((star, i) => ({
    stars: star,
    pct: reviewsData[i] ?? 0,
  }));

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
      <h2 className="text-2xl lg:text-3xl font-black text-(--text-d1) mb-12">
        {t("details.recorded.feedback.title")}
      </h2>

      {/* Rating Summary */}
      <div className="flex flex-col lg:flex-row gap-16 items-center mb-16">
        {/* Main Score */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <span className="text-8xl font-black text-(--text-d1)">
            {rating.toFixed(1)}
          </span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className={
                  s <= Math.round(rating)
                    ? "w-6 h-6 text-[#FFD130] fill-[#FFD130]"
                    : "w-6 h-6 text-gray-200 fill-gray-200"
                }
              />
            ))}
          </div>
        </div>

        {/* Bars */}
        <div className="flex-1 w-full space-y-4">
          {ratingBars.map((r) => (
            <div key={r.stars} className="flex items-center gap-6">
              <span className="text-sm font-black text-(--text-d1) w-14 shrink-0">
                {r.stars} {t("details.recorded.feedback.stars")}
              </span>
              <div className="flex-1 h-2.5 bg-(--bg-l1) rounded-full overflow-hidden">
                <div
                  className="h-full bg-(--primary) rounded-full transition-all duration-500"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <span className="text-sm font-bold text-(--text-muted) w-12 text-end">
                {r.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      {isLoading ? (
        <div className="space-y-6 mb-12">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted animate-pulse" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-muted animate-pulse rounded w-1/3" />
                  <div className="h-3 bg-muted animate-pulse rounded w-1/2" />
                </div>
              </div>
              <div className="h-4 bg-muted animate-pulse rounded w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-10 mb-12">
          {reviews.map((review) => (
            <div key={review.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-(--bg-l1) bg-(--bg-l1) flex items-center justify-center shrink-0">
                    {review.user.image ? (
                      <Image
                        src={review.user.image}
                        alt={review.user.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-lg font-black text-(--primary)">
                        {review.user.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-black text-(--text-d1)">
                      {review.user.name}
                    </span>
                    <span className="text-xs text-(--text-muted) font-medium italic">
                      {t("details.recorded.feedback.on")}{" "}
                      {new Date(review.created_at).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={
                        s <= review.rating
                          ? "w-4 h-4 text-[#FFD130] fill-[#FFD130]"
                          : "w-4 h-4 text-gray-200 fill-gray-200"
                      }
                    />
                  ))}
                </div>
              </div>
              <p className="text-(--text-d3) leading-relaxed lg:pl-16">
                {review.review}
              </p>
            </div>
          ))}
        </div>
      )}

      {data?.paginate && data.paginate.total > reviews.length && (
        <button className="hidden w-full py-4 bg-(--bg-l1) text-(--text-d1) font-extrabold rounded-2xl hover:bg-[#F3F0FF] transition-all text-sm">
          {t("details.recorded.feedback.seeAll")}
        </button>
      )}

      {/* Review Form — visible only for enrolled users */}
      {isEnrolled && (
        <div className="mt-10 pt-10 border-t border-(--border)">
          <ReviewForm courseSlug={slug} />
        </div>
      )}
    </div>
  );
}

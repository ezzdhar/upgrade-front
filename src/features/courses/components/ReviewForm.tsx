"use client";

import React, { useState } from "react";
import { Star, Send, Loader2 } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import { useAddReview } from "@/features/courses/hooks/useCourseReviews";

interface ReviewFormProps {
  courseSlug: string;
  onSuccess?: () => void;
}

export function ReviewForm({ courseSlug, onSuccess }: ReviewFormProps) {
  const { t } = useTranslation("courses");
  const { mutate: addReview, isPending, isSuccess, isError } = useAddReview(courseSlug);

  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !review.trim()) return;

    addReview(
      { course_slug: courseSlug, rating, review: review.trim() },
      {
        onSuccess: () => {
          setRating(0);
          setReview("");
          onSuccess?.();
        },
      }
    );
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="text-4xl mb-3">🎉</div>
        <p className="text-green-700 font-bold text-lg">
          {t("details.recorded.feedback.reviewSubmitted") || "Thank you for your review!"}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-(--border) rounded-2xl p-8 shadow-sm space-y-6"
    >
      <h3 className="text-xl font-black text-(--text-d1)">
        {t("details.recorded.feedback.writeReview") || "Write a Review"}
      </h3>

      {/* Star Rating Picker */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-(--text-d2)">
          {t("details.recorded.feedback.yourRating") || "Your Rating"}
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="transition-transform hover:scale-125"
              aria-label={`Rate ${star} stars`}
            >
              <Star
                className={cn(
                  "w-8 h-8 transition-colors",
                  star <= (hovered || rating)
                    ? "text-[#FFD130] fill-[#FFD130]"
                    : "text-gray-200 fill-gray-200"
                )}
              />
            </button>
          ))}
        </div>
        {rating === 0 && (
          <p className="text-xs text-(--text-muted) italic">
            {t("details.recorded.feedback.selectRating") || "Please select a rating"}
          </p>
        )}
      </div>

      {/* Review Text */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="review-text"
          className="text-sm font-bold text-(--text-d2)"
        >
          {t("details.recorded.feedback.yourReview") || "Your Review"}
        </label>
        <textarea
          id="review-text"
          rows={4}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder={
            t("details.recorded.feedback.reviewPlaceholder") ||
            "Share your experience with this course..."
          }
          className="w-full px-4 py-3 rounded-xl border border-(--border) text-sm font-medium text-(--text-d2) focus:outline-none focus:ring-2 focus:ring-(--primary) resize-none"
        />
      </div>

      {isError && (
        <p className="text-sm text-red-500 font-medium">
          {t("details.recorded.feedback.reviewError") ||
            "Failed to submit review. Please try again."}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending || rating === 0 || !review.trim()}
        className={cn(
          "flex items-center gap-3 px-8 py-3.5 bg-(--p-d1) text-white font-bold rounded-xl transition-all",
          "hover:bg-(--primary) disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        {isPending ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Send className="w-5 h-5" />
        )}
        {isPending
          ? t("details.recorded.feedback.submitting") || "Submitting..."
          : t("details.recorded.feedback.submitReview") || "Submit Review"}
      </button>
    </form>
  );
}

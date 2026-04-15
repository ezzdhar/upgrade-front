"use client";

import {
  Clock,
  Trophy,
  Infinity as Forever,
  Video,
  Users,
  Ticket,
} from "lucide-react";
import type { CourseFormatDetail } from "@/features/courses/models/course.schema";
import React from "react";
import { useCheckout } from "../hooks/useCheckout";
import { cookies } from "@/core/lib/cookies";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";
import { Button } from "@/components/ui/button";

interface EnrollmentSidebarProps {
  formatData: CourseFormatDetail;
  onEnroll?: () => void;
}

export function EnrollmentSidebar({
  formatData,
  onEnroll,
}: EnrollmentSidebarProps) {
  const { t } = useTranslation("courses");
  const [couponCode, setCouponCode] = React.useState("");
  const { mutate: checkout, isPending: isCheckingOut } = useCheckout();

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      toast.error(
        t("details.recorded.enrollment.coupon.error_empty") ||
          "Please enter a coupon code",
      );
      return;
    }
    // Coupon validation is typically handled by the checkout API itself or a separate validation endpoint.
    // For now, we just store it to be sent with checkout.
    toast.success(
      t("details.recorded.enrollment.coupon.success_applied") ||
        "Coupon applied!",
    );
  };

  const handleEnrollClick = () => {
    const token = cookies.get("auth_token");
    if (!token) {
      // Trigger login modal via custom event
      window.dispatchEvent(new CustomEvent("trigger-login"));
      return;
    }

    checkout(
      {
        course_type_id: String(formatData.id),
        coupon_id: couponCode || undefined,
      },
      {
        onSuccess: () => {
          onEnroll?.();
          toast.success("Enrolled successfully!");
        },
      },
    );
  };

  const currentPrice = Number(formatData.price);
  const oldPrice = formatData.instead_of_price
    ? Number(formatData.instead_of_price)
    : null;

  const hasDiscount =
    !formatData.is_free && oldPrice !== null && oldPrice > currentPrice;

  const discountPct = hasDiscount
    ? Math.round(((oldPrice! - currentPrice) / oldPrice!) * 100)
    : null;

  const features = [
    {
      icon: <Clock className="w-5 h-5 text-(--text-muted)" />,
      label: `${formatData.duration || t("details.recorded.enrollment.features.duration")}`,
    },
    {
      icon: <Video className="w-5 h-5 text-(--text-muted)" />,
      label: `${formatData.lectures_count} ${t("details.recorded.enrollment.features.lessons")}`,
    },
    ...(formatData.capacity
      ? [
          {
            icon: <Users className="w-5 h-5 text-(--text-muted)" />,
            label: `${formatData.capacity} ${t("details.recorded.enrollment.features.capacity") || "Student Capacity"}`,
          },
        ]
      : []),
    {
      icon: <Trophy className="w-5 h-5 text-(--text-muted)" />,
      label: t("details.recorded.enrollment.features.certificate"),
    },
    {
      icon: <Forever className="w-5 h-5 text-(--text-muted)" />,
      label: t("details.recorded.enrollment.features.lifetime"),
    },
  ];

  return (
    <aside className="w-full space-y-6">
      <div className="bg-white border border-(--border)/60 rounded-3xl p-8 shadow-xs">
        {/* Price Card */}
        <div className="space-y-6">
          {!formatData.is_enrolled ? (
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-(--text-d1)">
                    ${formatData.price.toLocaleString()}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-(--text-muted) line-through font-medium">
                      ${oldPrice?.toLocaleString()}
                    </span>
                  )}
                </div>
                {hasDiscount && (
                  <div className="px-3 py-1 bg-[#F5F3FF] text-(--primary) rounded-full text-[10px] font-black uppercase tracking-wider">
                    {discountPct}% {t("details.recorded.enrollment.off")}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-green-800">
                  {t("details.recorded.enrollment.alreadyEnrolled") ||
                    "Already Enrolled"}
                </span>
                <span className="text-xs text-green-600">
                  {t("details.recorded.enrollment.enjoyLearning") ||
                    "Enjoy your course"}
                </span>
              </div>
            </div>
          )}

          {/* Enroll Button */}
          {!formatData.is_enrolled ? (
            <Button
              onClick={handleEnrollClick}
              disabled={isCheckingOut}
              isLoading={isCheckingOut}
              className="w-full h-14 bg-[#2E234E] hover:bg-(--primary) disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl text-base transition-all shadow-md shadow-purple-900/10"
            >
              {t("details.recorded.enrollment.enrollNow")}
            </Button>
          ) : (
            <button
              disabled
              className="w-full bg-(--bg-warm) text-(--primary) opacity-70 font-black py-4 rounded-2xl text-base cursor-default"
            >
              {t("details.recorded.enrollment.enrolled") || "Enrolled"}
            </button>
          )}

          {/* Divider */}
          <div className="h-px w-full bg-(--border)/40" />

          {/* Features List */}
          <div className="space-y-4 pt-2">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 text-(--text-d3)"
              >
                <div className="shrink-0">{feature.icon}</div>
                <span className="text-sm font-bold text-(--text-d2)">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coupon Section */}
      <div className="bg-white border border-(--border)/60 rounded-3xl p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <Ticket className="w-5 h-5 text-(--primary)" />
          <h3 className="text-sm font-black text-(--text-d1)">
            {t("details.recorded.enrollment.coupon.title") || "Coupon"}
          </h3>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder={
              t("details.recorded.enrollment.coupon.placeholder") ||
              "Enter Coupon"
            }
            className="flex-1 bg-(--bg-warm) border border-(--border) rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-(--primary) transition-colors"
          />
          <button
            onClick={handleApplyCoupon}
            className="bg-(--p-d1) hover:bg-(--primary) text-white font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-sm"
          >
            {t("details.recorded.enrollment.coupon.apply") || "Apply"}
          </button>
        </div>
      </div>
    </aside>
  );
}

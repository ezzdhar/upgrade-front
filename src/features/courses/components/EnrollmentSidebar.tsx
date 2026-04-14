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
        },
      },
    );
  };

  const hasDiscount =
    !formatData.is_free &&
    formatData.instead_of_price !== null &&
    formatData.instead_of_price > formatData.price;

  const discountPct = hasDiscount
    ? Math.round(
        ((formatData.instead_of_price! - formatData.price) /
          formatData.instead_of_price!) *
          100,
      )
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
    {
      icon: <Users className="w-5 h-5 text-(--text-muted)" />,
      label: `${formatData.capacity} ${t("details.recorded.enrollment.features.capacity") || "Student Capacity"}`,
    },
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
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-(--text-d1)">
                  ${formatData.price.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-(--text-muted) line-through font-medium">
                    ${formatData.instead_of_price!.toLocaleString()}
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

          {/* Enroll Button */}
          <button
            onClick={handleEnrollClick}
            disabled={isCheckingOut}
            className="w-full bg-[#2E234E] hover:bg-(--primary) disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl text-base transition-all shadow-md shadow-purple-900/10"
          >
            {isCheckingOut
              ? t("common.processing") || "Processing..."
              : t("details.recorded.enrollment.enrollNow")}
          </button>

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

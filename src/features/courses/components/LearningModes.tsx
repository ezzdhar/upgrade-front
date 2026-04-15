"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Users,
  FileText,
  ArrowRight,
  Video,
  MapPin,
  UserCheck,
  UsersRound,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import type {
  CourseFormat,
  CourseFormatType,
} from "@/features/courses/models/course.schema";

// Mode config: icon + translation key + overlay gradient
const MODE_CONFIG: Record<
  CourseFormatType,
  {
    icon: React.ReactNode;
    titleKey: string;
    descKey: string;
    badgeKey: string;
    badgeColor: string;
    overlay: string;
    cover: string;
  }
> = {
  recorded: {
    icon: <Video className="w-6 h-6" />,
    titleKey: "details.modes.recorded.title",
    descKey: "details.modes.recorded.description",
    badgeKey: "details.modes.badges.mostPopular",
    badgeColor: "bg-[#2A1A49]",
    overlay: "from-[#1a0533]/70 via-[#2A1A49]/40 to-transparent",
    cover: "/images/recorded.jpg",
  },
  onsite: {
    icon: <MapPin className="w-6 h-6" />,
    titleKey: "details.modes.onSite.title",
    descKey: "details.modes.onSite.description",
    badgeKey: "details.modes.badges.inPerson",
    badgeColor: "bg-[#0f4c35]",
    overlay: "from-[#0f4c35]/70 via-[#166534]/40 to-transparent",
    cover: "/images/onsite.jpg",
  },
  private_live: {
    icon: <UserCheck className="w-6 h-6" />,
    titleKey: "details.modes.privateLive.title",
    descKey: "details.modes.privateLive.description",
    badgeKey: "details.modes.badges.premium",
    badgeColor: "bg-[#701A75]",
    overlay: "from-[#701A75]/70 via-[#86198f]/40 to-transparent",
    cover: "/images/private-live.jpg",
  },
  public_live: {
    icon: <UsersRound className="w-6 h-6" />,
    titleKey: "details.modes.publicLive.title",
    descKey: "details.modes.publicLive.description",
    badgeKey: "details.modes.badges.liveOnline",
    badgeColor: "bg-[#92400e]",
    overlay: "from-[#92400e]/70 via-[#b45309]/40 to-transparent",
    cover: "/images/public-live.jpg",
  },
};

// Route mapping: API format → URL segment
const FORMAT_ROUTE: Record<CourseFormatType, string> = {
  recorded: "recorded",
  onsite: "onsite",
  private_live: "private-live",
  public_live: "public-live",
};

interface ModeCardProps {
  format: CourseFormat;
  slug: string;
  isRtl: boolean;
  t: (key: string) => string;
}

const ModeCard = ({ format, slug, isRtl, t }: ModeCardProps) => {
  const router = useRouter();
  const config = MODE_CONFIG[format.format];

  const priceDisplay = format.is_free
    ? t("details.modes.free") || "Free"
    : `${format.price.toLocaleString()} EGP`;

  const oldPriceDisplay =
    !format.is_free && format.instead_of_price
      ? `${format.instead_of_price.toLocaleString()} EGP`
      : null;

  const { locale } = useParams();

  const handleViewDetails = () => {
    router.push(`/${locale}/courses/${slug}/${FORMAT_ROUTE[format.format]}`);
  };

  return (
    <div className="bg-white border border-(--border) rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow h-full">
      {/* Course Cover Image with colored overlay per format type */}
      <div
        className="relative h-[220px] bg-cover bg-center"
        style={{ backgroundImage: `url(${config.cover})` }}
      >
        {/* Gradient overlay — color coded per format */}
        <div
          className={cn("absolute inset-0 bg-linear-to-t", config.overlay)}
        />

        {/* Format Icon */}
        <div className="absolute bottom-4 inset-s-4 p-2.5 bg-white/20 backdrop-blur-sm rounded-xl text-white">
          {config.icon}
        </div>

        {/* Badge */}
        <div
          className={cn(
            "absolute top-4 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg",
            config.badgeColor,
            isRtl ? "right-4" : "left-4",
          )}
        >
          {t(config.badgeKey)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#F3F0FF] text-(--primary) rounded-xl">
            {config.icon}
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-(--text-d1)">
            {t(config.titleKey)}
          </h3>
        </div>

        <p className="text-sm text-(--text-d3) leading-relaxed line-clamp-3">
          {t(config.descKey)}
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 border-t border-(--bg-l1)">
          <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
            <FileText className="w-3.5 h-3.5" />
            {format.lectures_count} {t("details.content.stats.doc")}
          </div>
          {format.capacity && (
            <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
              <Users className="w-3.5 h-3.5" />
              {format.capacity} {t("details.content.stats.student")}
            </div>
          )}
          {format.attachments_count > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
              <FileText className="w-3.5 h-3.5" />
              {format.attachments_count} {t("details.content.stats.doc")}
            </div>
          )}
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between mt-auto pt-4">
          {!format.is_enrolled && (
            <div className="flex flex-col">
              <span className="text-xs text-(--text-muted) uppercase font-bold tracking-wider">
                {t("details.modes.priceLabel")}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-(--text-d1)">
                  {priceDisplay}
                </span>
                {oldPriceDisplay && (
                  <span className="text-sm text-(--text-muted) line-through">
                    {oldPriceDisplay}
                  </span>
                )}
              </div>
            </div>
          )}
          {format.is_enrolled && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                {t("details.modes.alreadyEnrolled") || "Already Enrolled"}
              </span>
            </div>
          )}
          <button
            onClick={handleViewDetails}
            className={cn(
              "font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-colors text-sm",
              format.is_enrolled 
                ? "bg-(--bg-warm) text-(--primary) hover:bg-(--border)/30" 
                : "bg-(--p-d1) text-white hover:bg-(--primary)"
            )}
          >
            {format.is_enrolled 
              ? (t("details.modes.goToCourse") || "Go to Course")
              : t("details.modes.viewDetails")}
            <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
          </button>
        </div>
      </div>
    </div>
  );
};

interface LearningModesProps {
  slug: string;
  formats: CourseFormat[];
}

export function LearningModes({ slug, formats }: LearningModesProps) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  if (!formats || formats.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-(--text-d1) mb-6">
            {t("details.modes.title")}
          </h2>
          <p className="text-lg text-(--text-d3) leading-relaxed">
            {t("details.modes.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {formats.map((format) => (
            <ModeCard
              key={format.id}
              format={format}
              slug={slug}
              isRtl={isRtl}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

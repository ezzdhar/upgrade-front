"use client";

import React from "react";
import Image from "next/image";
import {
  Users,
  FileText,
  Clock,
  Star,
  ArrowRight,
  Video,
  MapPin,
  UserCheck,
  UsersRound,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

interface ModeCardProps {
  image: string;
  badge?: { text: string; color: string };
  icon: React.ReactNode;
  title: string;
  description: string;
  students: string;
  docs: string;
  duration: string;
  rating: string;
  reviews: string;
  price: string;
  isRtl?: boolean;
  t: (key: string) => string;
}

const ModeCard = ({
  image,
  badge,
  icon,
  title,
  description,
  students,
  docs,
  duration,
  rating,
  reviews,
  price,
  isRtl,
  t,
}: ModeCardProps) => (
  <div className="bg-white border border-(--border) rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow h-full">
    {/* Image with Badge */}
    <div className="relative h-[220px]">
      <Image src={image} alt={title} fill className="object-cover" />
      {badge && (
        <div
          className={cn(
            "absolute top-4 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg",
            badge.color,
            isRtl ? "right-4" : "left-4",
          )}
        >
          {badge.text}
        </div>
      )}
    </div>

    {/* Content */}
    <div className="p-6 flex-1 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-[#F3F0FF] text-(--primary) rounded-xl">
          {icon}
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-(--text-d1)">
          {title}
        </h3>
      </div>

      <p className="text-sm text-(--text-d3) leading-relaxed line-clamp-3">
        {description}
      </p>

      {/* Stats Row */}
      <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 border-t border-(--bg-l1)">
        <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
          <Users className="w-3.5 h-3.5" />
          {students} {t("details.content.stats.student")}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
          <FileText className="w-3.5 h-3.5" />
          {docs} {t("details.content.stats.doc")}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-medium">
          <Clock className="w-3.5 h-3.5" />
          {duration}
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <Star className="w-3.5 h-3.5 text-[#FFD130] fill-[#FFD130]" />
          <span className="text-xs font-bold text-(--text-d1)">{rating}</span>
          <span className="text-[10px] text-(--text-muted)">({reviews})</span>
        </div>
      </div>

      {/* Price and CTA */}
      <div className="flex items-center justify-between mt-auto pt-4">
        <div className="flex flex-col">
          <span className="text-xs text-(--text-muted) uppercase font-bold tracking-wider">
            {t("details.modes.priceLabel")}
          </span>
          <span className="text-2xl font-black text-(--text-d1)">{price}</span>
        </div>
        <button className="bg-(--p-d1) text-white font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 hover:bg-(--primary) transition-colors text-sm">
          {t("details.modes.viewDetails")}
          <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
        </button>
      </div>
    </div>
  </div>
);

export function LearningModes() {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  const modes = [
    {
      id: "recorded",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop",
      badge: {
        text: t("details.modes.badges.mostPopular"),
        color: "bg-[#2A1A49]",
      },
      icon: <Video className="w-6 h-6" />,
      title: t("details.modes.recorded.title"),
      description: t("details.modes.recorded.description"),
      students: "500",
      docs: "12",
      duration: "1 h 30 min",
      rating: "5.0",
      reviews: "2,340",
      price: "1,200 LE",
    },
    {
      id: "onSite",
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1470&auto=format&fit=crop",
      badge: {
        text: t("details.modes.badges.inPerson"),
        color: "bg-[#2A1A49]",
      },
      icon: <MapPin className="w-6 h-6" />,
      title: t("details.modes.onSite.title"),
      description: t("details.modes.onSite.description"),
      students: "500",
      docs: "12",
      duration: "1 h 30 min",
      rating: "5.0",
      reviews: "2,340",
      price: "2,600 LE",
    },
    {
      id: "privateLive",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop",
      badge: { text: t("details.modes.badges.premium"), color: "bg-[#701A75]" },
      icon: <UserCheck className="w-6 h-6" />,
      title: t("details.modes.privateLive.title"),
      description: t("details.modes.privateLive.description"),
      students: "500",
      docs: "12",
      duration: "1 h 30 min",
      rating: "5.0",
      reviews: "2,340",
      price: "5,600 LE",
    },
    {
      id: "publicLive",
      image:
        "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=1470&auto=format&fit=crop",
      badge: {
        text: t("details.modes.badges.liveOnline"),
        color: "bg-[#F59E0B]",
      },
      icon: <UsersRound className="w-6 h-6" />,
      title: t("details.modes.publicLive.title"),
      description: t("details.modes.publicLive.description"),
      students: "500",
      docs: "12",
      duration: "1 h 30 min",
      rating: "5.0",
      reviews: "2,340",
      price: "3,300 LE",
    },
  ];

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
          {modes.map((mode) => (
            <ModeCard key={mode.id} {...mode} isRtl={isRtl} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

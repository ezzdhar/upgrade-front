"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { useInstructors } from "@/features/instructors/hooks/useInstructors";
import { InstructorCard } from "./InstructorCard";

export function PopularInstructors() {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  const { data, isLoading } = useInstructors({
    per_page: 4,
  });

  const instructors = data?.instructors ?? [];
  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Decorative Book */}
      <div
        className="absolute top-10 -left-12.5 lg:left-0 opacity-10 pointer-events-none"
        style={{
          transform:
            locale === "ar" ? "scaleX(-1) rotate(-15deg)" : "rotate(-15deg)",
        }}
      >
        <Image
          src="/images/book.svg"
          alt="Decorative Book"
          width={240}
          height={240}
        />
      </div>

      <div className="container relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-[#2F215A] mb-3">
              {t("instructors.title")}
            </h2>
            <p className="text-lg text-(--text-d3) max-w-2xl">
              {t("instructors.subtitle")}
            </p>
          </div>

          <Link
            href={`/${locale}/instructors`}
            className="group inline-flex items-center gap-2 px-6 py-2.5 border border-[#2F215A] text-[#2F215A] font-bold rounded-lg hover:bg-[#2F215A] hover:text-white transition-all duration-300"
          >
            <span>{t("instructors.showAll")}</span>
            <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-[350px] rounded-2xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : instructors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {instructors.map((instructor) => (
              <InstructorCard
                key={instructor.id}
                name={instructor.name}
                title={instructor.title || t("instructors.defaultTitle")}
                image={instructor.image}
                rating={instructor.ratings || 0}
                students={instructor.enrollments_count || 0}
                courses={instructor.courses_count || 0}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-400">
            {t("common:noInstructorsFound") || "No instructors found"}
          </div>
        )}
      </div>
    </section>
  );
}

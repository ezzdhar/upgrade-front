"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { useTranslation } from "@/core/i18n/hooks";
import { CourseCard } from "./CourseCard";

interface RecommendedCourseMock {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  instructorName: string;
  instructorAvatar: string;
  studentsCount: string;
  rating: string;
  slug: string;
}

const RECOMMENDED_COURSES: RecommendedCourseMock[] = [
  {
    id: 1,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals",
  },
  {
    id: 2,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-2",
  },
  {
    id: 3,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-3",
  },
  {
    id: 4,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-4",
  },
  {
    id: 5,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-5",
  },
  {
    id: 6,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-6",
  },
  {
    id: 7,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-7",
  },
  {
    id: 8,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Mohamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
    slug: "civil-engineering-fundamentals-8",
  },
];

interface IProps {
  sectionName: string;
  sectionDescription: string;
}

export function RecommendedCourses({
  sectionName,
  sectionDescription,
}: IProps) {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  interface TranslatedCourse {
    id: number;
    title: string;
    description: string;
  }

  const translatedCourses = (
    t("recommended.courses", { returnObjects: true }) as TranslatedCourse[]
  ).map((course, index) => ({
    ...RECOMMENDED_COURSES[index], // Use existing mock structure for instructor/rating
    ...course, // Override with translated title/desc
  }));

  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="py-16 bg-white">
      <div className="container">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-[#2F215A] mb-2 px-1">
            {t(sectionName)}
          </h2>
          <p className="text-lg text-(--text-d3) px-1">
            {t(sectionDescription)}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-1">
          {translatedCourses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              description={course.description}
              thumbnail={course.thumbnail}
              instructorName={course.instructorName}
              instructorAvatar={course.instructorAvatar}
              studentsCount={course.studentsCount}
              rating={course.rating}
              slug={course.slug}
            />
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-12 flex justify-end px-1">
          <Link
            href={`/${locale}/courses`}
            className="group flex items-center gap-2 text-(--p-d1) font-bold text-lg hover:text-(--primary) transition-colors"
          >
            <span>{t("recommended.showAll")}</span>
            <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

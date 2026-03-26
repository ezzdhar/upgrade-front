"use client";

import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import { CourseCard } from "@/features/landing/components/CourseCard";

export function ExploreMoreCourses() {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  // Mock data for related courses
  const relatedCourses = [
    {
      id: 1,
      title: "Advanced Marketing Strategy",
      instructor: "Sarah Johnson",
      rating: 4.8,
      reviews: 1240,
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1470&auto=format&fit=crop",
      category: "Marketing",
      duration: "12 Hours",
      lessons: 24,
      slug: "advanced-marketing-strategy",
    },
    {
      id: 2,
      title: "Python for Data Science",
      instructor: "David Miller",
      rating: 4.9,
      reviews: 3500,
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1470&auto=format&fit=crop",
      category: "Data Science",
      duration: "15 Hours",
      lessons: 30,
      slug: "python-for-data-science",
    },
    {
      id: 3,
      title: "UX/UI Design Fundamentals",
      instructor: "Emily Chen",
      rating: 4.7,
      reviews: 1800,
      price: 45.0,
      image:
        "https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=1470&auto=format&fit=crop",
      category: "Design",
      duration: "10 Hours",
      lessons: 20,
      slug: "ux-ui-design-fundamentals",
    },
  ];

  return (
    <section className="py-20 border-t border-(--border)">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-(--text-d1)">
              {t("details.recorded.explore.title")}
            </h2>
            <p className="text-(--text-muted) font-medium max-w-2xl">
              {t("details.recorded.explore.subtitle")}
            </p>
          </div>
          <button className="flex items-center gap-2 text-(--primary) font-bold hover:underline transition-all">
            <span>See all courses</span>
            <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedCourses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              slug={course.slug}
              title={course.title}
              description="Master learning strategies with hands-on projects and expert guidance."
              thumbnail={course.image}
              instructorName={course.instructor}
              instructorAvatar={`https://i.pravatar.cc/100?u=${course.instructor}`}
              studentsCount={course.reviews.toString()}
              rating={course.rating.toString()}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

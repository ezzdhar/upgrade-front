import { Suspense } from "react";
import { CoursesHero } from "@/features/courses/components/CoursesHero";
import { CoursesSearchHeader } from "@/features/courses/components/CoursesSearchHeader";
import { CoursesFilterSideBar } from "@/features/courses/components/CoursesFilterSideBar";
import { CoursesGrid } from "@/features/courses/components/CoursesGrid";

export const metadata = {
  title: "Explore Courses | Upgrade",
  description:
    "Browse hundreds of courses in project management, professional skills, and certification programs tailored for your career growth.",
};

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <CoursesHero />

      <div className="container mx-auto px-4 md:px-6 pb-24">
        {/* Search & Filters Header */}
        <Suspense>
          <CoursesSearchHeader />
        </Suspense>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <div className="w-full lg:w-auto lg:shrink-0">
            <Suspense>
              <CoursesFilterSideBar />
            </Suspense>
          </div>

          {/* Main Content: Course Grid + Pagination */}
          <div className="flex-1 w-full min-w-0">
            <Suspense>
              <CoursesGrid />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}

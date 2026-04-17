"use client";

import React from "react";
import { CourseVideoPlayer } from "@/features/courses/components/CourseVideoPlayer";
import { CourseDetailsHero } from "@/features/courses/components/CourseDetailsHero";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { CourseCurriculum } from "@/features/courses/components/CourseCurriculum";
import { InstructorProfile } from "@/features/courses/components/InstructorProfile";
import { StudentFeedback } from "@/features/courses/components/StudentFeedback";
import { EnrollmentSidebar } from "@/features/courses/components/EnrollmentSidebar";
import { EnrolledSidebar } from "@/features/courses/components/EnrolledSidebar";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";
import { useCourseDetail } from "@/features/courses/hooks/useCourseDetail";
import { useCourseFormat } from "@/features/courses/hooks/useCourseFormat";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";
import { useCourseSections } from "@/features/courses/hooks/useCourseSections";
import { useParams, useRouter } from "next/navigation";
import { RecommendedPaths } from "@/features/courses/components/RecommendedPaths";

/**
 * Page for Recorded Course format.
 * - Resolves formatId from slug.
 * - Fetches course sections to auto-select first preview video.
 * - Coordinates video state between Player and Curriculum.
 */
interface RecordedCoursePageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default function RecordedCoursePage({
  params,
}: RecordedCoursePageProps) {
  const router = useRouter();
  const { slug, locale } = React.use(params);

  const [activeVideoUrl, setActiveVideoUrl] = React.useState<string | null>(
    null,
  );

  // 1. Get course overview to find the "recorded" formatId
  const { data: courseDetail, isLoading: detailLoading } =
    useCourseDetail(slug);

  const videoPlayerRef = React.useRef<HTMLDivElement>(null);

  const recordedFormat = courseDetail?.formats.find(
    (f) => f.format === "recorded",
  );

  // 2. Get format-specific data
  const { data: formatData, isLoading: formatLoading } = useCourseFormat(
    recordedFormat?.id,
  );

  // 3. Check enrollment status (real — returns false for visitors)
  const { data: enrollment, isLoading: enrollLoading } = useEnrollmentStatus(
    slug,
    recordedFormat?.id,
  );

  // 4. Get curriculum (to find first preview video)
  const { data: sectionsData, isLoading: sectionsLoading } = useCourseSections(
    recordedFormat?.id,
  );

  const isEnrolled =
    enrollment?.is_enrolled ||
    formatData?.is_enrolled ||
    courseDetail?.is_enrolled ||
    false;

  // Auto-select first available video on load
  React.useEffect(() => {
    if (sectionsData?.sections && !activeVideoUrl) {
      for (const section of sectionsData.sections) {
        const targetLecture = section.lectures.find(
          (l) => (isEnrolled || l.is_preview) && l.video_url,
        );
        if (targetLecture?.video_url) {
          setActiveVideoUrl(targetLecture.video_url);
          break;
        }
      }
    }
  }, [sectionsData, activeVideoUrl, isEnrolled]);

  const isLoading =
    detailLoading || formatLoading || enrollLoading || sectionsLoading;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-(--bg-warm) pb-20 pt-10">
        <div className="container mx-auto px-4 md:px-6 space-y-8">
          <div className="h-72 rounded-3xl bg-muted animate-pulse" />
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-[68%] space-y-8">
              <div className="h-48 rounded-3xl bg-muted animate-pulse" />
              <div className="h-96 rounded-3xl bg-muted animate-pulse" />
            </div>
            <div className="lg:w-[32%]">
              <div className="h-80 rounded-3xl bg-muted animate-pulse" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!courseDetail || !formatData) {
    return (
      <main className="min-h-screen bg-(--bg-warm) pb-20 pt-10 flex items-center justify-center">
        <p className="text-red-500 text-lg font-medium">
          Course not found or this format is unavailable.
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-(--bg-warm) pb-20 relative pt-10">
      <div className="container mx-auto px-4 md:px-6 py-10 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 xl:gap-20">
          {/* Main Content (70%) */}
          <div className="lg:w-[68%] space-y-10">
            {/* Video Player */}
            <div ref={videoPlayerRef}>
              <CourseVideoPlayer
                videoUrl={activeVideoUrl}
                poster={courseDetail.cover}
              />
            </div>

            {!isEnrolled ? (
              /* ── Visitor / Not Enrolled View ── */
              <>
                <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
                  <CourseDetailsHero
                    slug={slug}
                    course={formatData}
                    showImage={false}
                  />
                </div>
                <CourseDescription
                  shortDescription={formatData.short_description}
                  whatLearn={formatData.what_learn}
                  studentsCount={formatData.enrollments_count}
                  documentsCount={formatData.attachments_count}
                />
                <CourseCurriculum
                  formatId={recordedFormat!.id}
                  isEnrolled={false}
                  activeVideoUrl={activeVideoUrl}
                  onVideoSelect={(url) => {
                    setActiveVideoUrl(url);
                    if (url) {
                      videoPlayerRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }
                  }}
                  paginate={sectionsData?.paginate}
                />
                <InstructorProfile instructor={formatData.instructor} />
                <StudentFeedback
                  slug={slug}
                  reviewsData={courseDetail.reviews_data}
                  rating={courseDetail.rating}
                  isEnrolled={false}
                />
              </>
            ) : (
              /* ── Enrolled View ── */
              <>
                <CourseCurriculum
                  formatId={recordedFormat!.id}
                  isEnrolled={true}
                  activeVideoUrl={activeVideoUrl}
                  onVideoSelect={(url) => {
                    setActiveVideoUrl(url);
                    if (url) {
                      videoPlayerRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }
                  }}
                  paginate={sectionsData?.paginate}
                />
                <StudentFeedback
                  slug={slug}
                  reviewsData={courseDetail.reviews_data}
                  rating={courseDetail.rating}
                  isEnrolled={true}
                />
              </>
            )}
          </div>

          {/* Sidebar (30%) */}
          <div className="lg:w-[32%]">
            <div className="sticky top-28 space-y-8">
              {!isEnrolled ? (
                <>
                  <EnrollmentSidebar
                    formatData={formatData}
                    onEnroll={() => {
                      router.push(`/${locale}/profile?tab=courses`);
                    }}
                  />
                  <div className="hidden lg:block">
                    <RecommendedPaths />
                  </div>
                </>
              ) : (
                <EnrolledSidebar
                  formatData={formatData}
                  enrollment={enrollment!}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <ExploreMoreCourses currentSlug={slug} />
    </main>
  );
}

import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { useParams } from "next/navigation";

/**
 * Fetches full course details by slug.
 * Includes formats[], reviews_data, and all course metadata.
 * Used on: /courses/[slug] overview page
 */
export const useCourseDetail = (slug: string) => {
  const { locale } = useParams();

  return useQuery({
    queryKey: ["course-detail", locale, slug],
    queryFn: () => courseRepo.getCourseBySlug(slug),
    enabled: !!slug,
  });
};

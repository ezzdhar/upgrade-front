import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";

/**
 * Fetches full course details by slug.
 * Includes formats[], reviews_data, and all course metadata.
 * Used on: /courses/[slug] overview page
 */
export const useCourseDetail = (slug: string) => {
  return useQuery({
    queryKey: ["course-detail", slug],
    queryFn: () => courseRepo.getCourseBySlug(slug),
    enabled: !!slug,
  });
};

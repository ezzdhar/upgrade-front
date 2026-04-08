import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";

/**
 * Fetches paginated reviews for a course.
 * Used on: StudentFeedback component
 */
export const useCourseReviews = (
  slug: string | null | undefined,
  params: { page?: number; per_page?: number } = {}
) => {
  return useQuery({
    queryKey: ["course-reviews", slug, params],
    queryFn: () => courseRepo.getCourseReviews(slug!, params),
    enabled: !!slug,
    select: (res) => ({
      reviews: res.data ?? [],
      paginate: res.paginate,
    }),
  });
};

/**
 * Mutation to submit a new review for a course.
 * Invalidates the reviews query on success.
 */
export const useAddReview = (slug: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: courseRepo.addReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["course-reviews", slug] });
    },
  });
};

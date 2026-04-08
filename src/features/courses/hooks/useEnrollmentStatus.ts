import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { cookies } from "@/core/lib/cookies";
import { EnrollmentStatus } from "../models/course.schema";

/**
 * Checks if the current user is enrolled (or applied) in a specific course format.
 *
 * - Returns visitor state placeholder if no token or missing params.
 * - Requires auth_token cookie to make the API call.
 */
export const useEnrollmentStatus = (
  slug: string | null | undefined,
  formatId: number | null | undefined
) => {
  const token =
    typeof window !== "undefined" ? cookies.get("auth_token") : undefined;

  return useQuery({
    queryKey: ["enrollment-status", slug, formatId],
    queryFn: () => courseRepo.getEnrollmentStatus(slug!, formatId!),
    enabled: !!token && !!slug && !!formatId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
    // If the user is not logged in or query disabled — default to visitor state
    placeholderData: {
      is_enrolled: false,
      is_applied: false,
      enrollment_id: null,
      progress: 0,
    } as EnrollmentStatus,
  });
};

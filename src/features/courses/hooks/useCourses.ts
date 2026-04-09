import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { CourseFilters } from "../models/course.schema";

/**
 * Fetches the paginated course listing with optional filters.
 * parent_id=2 is always injected by the repo.
 */
export const useCourses = (filters: CourseFilters = {}) => {
  return useQuery({
    queryKey: ["courses", filters],
    queryFn: () => courseRepo.getCourses(filters),
    placeholderData: keepPreviousData,
    select: (res) => ({
      courses: res.data ?? [],
      paginate: res.paginate,
    }),
  });
};

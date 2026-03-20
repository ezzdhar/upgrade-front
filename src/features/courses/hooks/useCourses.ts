import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { CourseFilters } from "../models/course.schema";

export const useCourses = (filters: CourseFilters = {}) => {
  return useQuery({
    queryKey: ["courses", filters],
    queryFn: () => courseRepo.getCourses(filters),
    select: (data) => data,
  });
};

import { useQuery } from "@tanstack/react-query";
import { instructorRepo } from "../api/instructor.repo";
import { instructorAdapter } from "../models/instructor.adapter";

export const instructorKeys = {
  all: ["instructors"] as const,
  list: (params: { page?: number; per_page?: number }) => [...instructorKeys.all, "list", params] as const,
  details: (id: string | number) => [...instructorKeys.all, "details", id.toString()] as const,
};

export const useInstructors = (params?: { page?: number; per_page?: number }) => {
  return useQuery({
    queryKey: instructorKeys.list(params || {}),
    queryFn: async () => {
      const response = await instructorRepo.getInstructors(params);
      return {
        instructors: instructorAdapter.toInstructorList(response.instructors),
        paginate: response.paginate,
      };
    },
  });
};

export const useInstructorDetails = (id: string | number) => {
  return useQuery({
    queryKey: instructorKeys.details(id),
    queryFn: async () => {
      const response = await instructorRepo.getInstructorDetails(id);
      return instructorAdapter.toInstructor(response);
    },
    enabled: !!id,
  });
};

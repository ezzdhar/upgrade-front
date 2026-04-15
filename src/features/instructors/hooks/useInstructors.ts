/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { instructorRepo } from "../api/instructor.repo";
import { instructorAdapter } from "../models/instructor.adapter";
import { useParams } from "next/navigation";

export const instructorKeys = {
  all: ["instructors"] as const,
  list: (locale: any, params: { page?: number; per_page?: number }) =>
    [...instructorKeys.all, "list", locale, params] as const,
  details: (locale: any, id: string | number) =>
    [...instructorKeys.all, "details", locale, id.toString()] as const,
};

export const useInstructors = (params?: {
  page?: number;
  per_page?: number;
}) => {
  const { locale } = useParams();
  return useQuery({
    queryKey: instructorKeys.list(locale, params || {}),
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
  const { locale } = useParams();
  return useQuery({
    queryKey: instructorKeys.details(locale, id),
    queryFn: async () => {
      const response = await instructorRepo.getInstructorDetails(id);
      return instructorAdapter.toInstructor(response);
    },
    enabled: !!id,
  });
};

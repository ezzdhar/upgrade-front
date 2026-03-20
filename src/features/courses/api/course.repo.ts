import { apiClient } from "@/core/api/api-client";
import { Course, CourseFilters } from "../models/course.schema";

export const courseRepo = {
  getCourses: async (filters: CourseFilters = {}): Promise<Course[]> => {
    // Convert filters to query string
    const queryParams = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        if (Array.isArray(value)) {
          value.forEach((val) => queryParams.append(`${key}[]`, val));
        } else {
          queryParams.append(key, String(value));
        }
      }
    });

    const queryString = queryParams.toString();
    const endpoint = `/courses${queryString ? `?${queryString}` : ""}`;

    return apiClient<Course[]>({
      endpoint,
      method: "GET",
    });
  },
};

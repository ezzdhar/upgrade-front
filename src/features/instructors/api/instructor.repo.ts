import { apiClient } from "@/core/api/api-client";
import { Instructor } from "../models/instructor.schema";

export interface InstructorListResponse {
  instructors: Instructor[];
  paginate: {
    per_page: number;
    current_page: number;
    last_page: number;
  };
}

export const instructorRepo = {
  getInstructors: async (params?: { page?: number; per_page?: number }): Promise<InstructorListResponse> => {
    let endpoint = "/instructors";
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append("page", params.page.toString());
    if (params?.per_page) queryParams.append("per_page", params.per_page.toString());
    
    const queryString = queryParams.toString();
    if (queryString) endpoint += `?${queryString}`;

    const response = await apiClient({
      endpoint,
      method: "GET",
      fullResponse: true,
    });

    return {
      instructors: response.data,
      paginate: response.paginate,
    };
  },

  getInstructorDetails: async (id: string | number): Promise<Instructor> => {
    return apiClient({
      endpoint: `/instructors/${id}`,
      method: "GET",
    });
  },
};

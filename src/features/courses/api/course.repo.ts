import { apiClient } from "@/core/api/api-client";
import { IApiResponse } from "@/types/api.types";
import {
  CourseListItem,
  CourseDetail,
  CourseFormatDetail,
  Section,
  Review,
  PaginateMeta,
  CourseFilters,
  EnrollmentStatus,
  CheckoutInput,
} from "../models/course.schema";
import { objectToFormData } from "@/core/api/api-utils";

// ─────────────────────────────────────────────────────────
// Internal helpers
// ─────────────────────────────────────────────────────────

function buildQuery(params: Record<string, unknown>): string {
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    if (Array.isArray(value)) {
      value.forEach((val) => queryParams.append(`${key}[]`, String(val)));
    } else {
      queryParams.append(key, String(value));
    }
  });
  return queryParams.toString();
}

interface PaginatedResponse<T> {
  data: T[];
  paginate: PaginateMeta | null;
}

// ─────────────────────────────────────────────────────────
// Course Repository
// ─────────────────────────────────────────────────────────

export const courseRepo = {
  /**
   * GET /courses
   * Fetches the paginated course listing with optional filters.
   * parent_id=2 is always injected automatically.
   */
  getCourses: async (
    filters: CourseFilters = {},
  ): Promise<PaginatedResponse<CourseListItem>> => {
    const query = buildQuery({ parent_id: 2, ...filters });
    const response = await apiClient({
      endpoint: `/courses${query ? `?${query}` : ""}`,
      method: "GET",
      fullResponse: true,
    });

    return {
      data: response.data,
      paginate: response.paginate,
    };
  },

  /**
   * GET /courses/:slug
   * Fetches full course detail (includes formats[], reviews_data).
   */
  getCourseBySlug: async (slug: string): Promise<CourseDetail> => {
    return apiClient<CourseDetail>({
      endpoint: `/courses/${slug}`,
      method: "GET",
    });
  },

  /**
   * GET /courses/format/:formatId
   * Fetches details for a specific course format (recorded / onsite / etc.).
   * The formatId comes from CourseDetail.formats[n].id
   */
  getCourseFormat: async (formatId: number): Promise<CourseFormatDetail> => {
    return apiClient<CourseFormatDetail>({
      endpoint: `/courses/format/${formatId}`,
      method: "GET",
    });
  },

  /**
   * GET /courses/format/sections/:formatId
   * Fetches sections and lectures for a specific format.
   */
  getCourseSections: async (
    formatId: number,
    params: { page?: number; per_page?: number } = {},
  ): Promise<PaginatedResponse<Section>> => {
    const query = buildQuery({
      parent_id: 2,
      per_page: 20,
      page: 1,
      ...params,
    });
    return apiClient<PaginatedResponse<Section>>({
      endpoint: `/courses/format/sections/${formatId}${query ? `?${query}` : ""}`,
      method: "GET",
      fullResponse: true,
    });
  },

  /**
   * GET /courses/reviews/:slug
   * Fetches paginated reviews for a course.
   */
  getCourseReviews: async (
    slug: string,
    params: { page?: number; per_page?: number } = {},
  ): Promise<PaginatedResponse<Review>> => {
    const query = buildQuery({ per_page: 10, page: 1, ...params });
    return apiClient<PaginatedResponse<Review>>({
      endpoint: `/courses/reviews/${slug}${query ? `?${query}` : ""}`,
      method: "GET",
      fullResponse: true,
    });
  },

  /**
   * POST /courses/add/review  [Auth Required]
   * Submits a new review for a course.
   */
  addReview: async (payload: {
    course_slug: string;
    rating: number;
    review: string;
  }): Promise<void> => {
    const formData = new FormData();
    formData.append("course_slug", payload.course_slug);
    formData.append("rating", String(payload.rating));
    formData.append("review", payload.review);

    return apiClient<void>({
      endpoint: "/courses/add/review",
      method: "POST",
      body: formData,
    });
  },

  /**
   * GET /courses/enrollment-status/:slug/:formatId
   * Checks if the user is enrolled or applied in a course format.
   */
  getEnrollmentStatus: async (
    slug: string,
    formatId: number,
  ): Promise<EnrollmentStatus> => {
    return apiClient<EnrollmentStatus>({
      endpoint: `/courses/enrollment-status/${slug}/${formatId}`,
      method: "GET",
    });
  },
  /**
   * GET /favorites [Auth Required]
   * Fetches the user's favorite courses.
   */
  getFavorites: async (): Promise<PaginatedResponse<CourseListItem>> => {
    return apiClient<PaginatedResponse<CourseListItem>>({
      endpoint: "/favorites",
      method: "GET",
      fullResponse: true,
    });
  },

  /**
   * POST /favorites/toggle [Auth Required]
   * Toggles a course favorite status.
   */
  toggleFavorite: async (courseSlug: string): Promise<IApiResponse<void>> => {
    const formData = new FormData();
    formData.append("course_slug", courseSlug);

    return apiClient<IApiResponse<void>>({
      endpoint: "/favorites/toggle",
      method: "POST",
      body: formData,
      fullResponse: true,
    });
  },

  /**
   * POST /api/v1/checkout [Auth Required]
   * Enrolls/Purchases a course format.
   */
  checkout: async (data: CheckoutInput): Promise<void> => {
    return apiClient<void>({
      endpoint: "/checkout",
      method: "POST",
      body: objectToFormData(data),
    });
  },
};

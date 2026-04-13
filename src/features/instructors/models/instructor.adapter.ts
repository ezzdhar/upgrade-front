/* eslint-disable @typescript-eslint/no-explicit-any */
import { Instructor } from "./instructor.schema";

const BASE_SITE_URL = "https://upgradecp.com";

const getFullUrl = (path: string | null | undefined) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${BASE_SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

export const instructorAdapter = {
  toInstructor: (data: any): Instructor => {
    return {
      id: data.id,
      title: data.title || null,
      email: data.email || "",
      name: data.name || "",
      phone_key: data.phone_key || null,
      phone: data.phone || null,
      full_phone: data.full_phone || "",
      image: getFullUrl(data.image),
      courses_count: data.courses_count || 0,
      enrollments_count: data.enrollments_count || 0,
      ratings: data.ratings || 0,
      courses: Array.isArray(data.courses)
        ? data.courses.map((course: any) => ({
            id: course.id,
            name: course.name,
            slug: course.slug,
            cover: getFullUrl(course.cover),
            short_description: course.short_description,
            enrollments_count: course.enrollments_count || 0,
            rating: course.rating || 0,
            instructor: {
              name: data.name,
              image: getFullUrl(data.image),
            },
          }))
        : [],
    };
  },

  toInstructorList: (data: any[]): Instructor[] => {
    if (!Array.isArray(data)) return [];
    return data.map(instructorAdapter.toInstructor);
  },
};

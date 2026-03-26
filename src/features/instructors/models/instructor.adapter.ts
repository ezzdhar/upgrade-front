/* eslint-disable @typescript-eslint/no-explicit-any */
import { Instructor } from "./instructor.schema";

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
      image: data.image || null,
      courses_count: data.courses_count || 0,
      enrollments_count: data.enrollments_count || 0,
      ratings: data.ratings || 0,
    };
  },

  toInstructorList: (data: any[]): Instructor[] => {
    if (!Array.isArray(data)) return [];
    return data.map(instructorAdapter.toInstructor);
  },
};

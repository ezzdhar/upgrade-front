/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProfileUser, MyCourse, profileUserSchema, myCourseSchema } from "./profile.schema";

const BASE_SITE_URL = "https://upgradecp.com";

const getFullUrl = (path: string | null | undefined) => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${BASE_SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

export const profileAdapter = {
  toProfileUser: (data: any): ProfileUser => {
    const user = profileUserSchema.parse(data);
    return {
      ...user,
      image: getFullUrl(user.image),
    };
  },

  toMyCourse: (data: any): MyCourse => {
    return {
      id: data.id,
      name: data.name || "",
      title: data.name || "",
      slug: data.slug || "",
      cover: getFullUrl(data.cover),
      rating: data.rating || 0,
      instructor_name: data.instructor?.name || "",
      instructor_image: getFullUrl(data.instructor?.image),
      completed_videos: data.completed_videos || 0,
      total_videos: data.total_videos || 1,
      price_data: data.price_data,
    };
  },

  toMyCourseList: (data: any[]): MyCourse[] => {
    if (!Array.isArray(data)) return [];
    return data.map((item) => profileAdapter.toMyCourse(item));
  },
};

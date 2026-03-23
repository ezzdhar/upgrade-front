/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProfileUser, MyCourse, profileUserSchema, myCourseSchema } from "./profile.schema";

export const profileAdapter = {
  toProfileUser: (data: any): ProfileUser => {
    return profileUserSchema.parse(data);
  },

  toMyCourse: (data: any): MyCourse => {
    return myCourseSchema.parse(data);
  },

  toMyCourseList: (data: any[]): MyCourse[] => {
    if (!Array.isArray(data)) return [];
    return data.map((item) => profileAdapter.toMyCourse(item));
  },
};

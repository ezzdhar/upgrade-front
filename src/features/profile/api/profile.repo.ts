import { apiClient } from "@/core/api/api-client";
import { objectToFormData } from "@/core/api/api-utils";
import { IApiResponse } from "@/types/api.types";
import {
  ProfileUser,
  UpdateProfileInput,
  UpdatePasswordInput,
  UpdateLanguageInput,
  DeleteAccountInput,
  MyCourse,
} from "../models/profile.schema";

export const profileRepo = {
  /** GET /api/v1/profile */
  getProfile: (): Promise<ProfileUser> =>
    apiClient<ProfileUser>({
      endpoint: "/profile",
      method: "GET",
    }),

  /** PUT /api/v1/profile/update — name + optional image */
  updateProfile: (data: UpdateProfileInput): Promise<ProfileUser> => {
    const fd = new FormData();
    fd.append("name", data.name);
    if (data.email) fd.append("email", data.email);
    if (data.headline) fd.append("headline", data.headline);
    if (data.description) fd.append("description", data.description);
    if (data.address) fd.append("address", data.address);
    if (data.phone) fd.append("phone", data.phone);
    if (data.image) fd.append("image", data.image);
    return apiClient<ProfileUser>({
      endpoint: "/profile/update",
      method: "POST",
      body: fd,
    });
  },

  /** PUT /api/v1/profile/update-password */
  updatePassword: (data: UpdatePasswordInput): Promise<null> => {
    const fd = new FormData();
    fd.append("old_password", data.old_password);
    fd.append("new_password", data.new_password);
    fd.append("password_confirmation", data.password_confirmation);

    return apiClient<null>({
      endpoint: "/profile/update-password",
      method: "POST",
      body: fd,
    });
  },

  /** PUT /api/v1/profile/update-language */
  updateLanguage: (data: UpdateLanguageInput): Promise<null> =>
    apiClient<null>({
      endpoint: "/profile/update-language",
      method: "POST",
      body: objectToFormData(data),
    }),

  /** POST /api/v1/profile/logout */
  logout: (): Promise<null> =>
    apiClient<null>({
      endpoint: "/profile/logout",
      method: "POST",
    }),

  /** DELETE /api/v1/profile/delete-account */
  deleteAccount: (data: DeleteAccountInput): Promise<null> =>
    apiClient<null>({
      endpoint: "/profile/delete-account",
      method: "DELETE",
      body: objectToFormData(data),
    }),

  /** GET /api/v1/my-courses */
  getMyCourses: (): Promise<IApiResponse<MyCourse[]>> =>
    apiClient<IApiResponse<MyCourse[]>>({
      endpoint: "/my-courses",
      method: "GET",
      fullResponse: true,
    }),
};

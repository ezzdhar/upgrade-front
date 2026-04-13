import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileRepo } from "../api/profile.repo";
import { profileAdapter } from "../models/profile.adapter";
import {
  UpdateProfileInput,
  UpdatePasswordInput,
  DeleteAccountInput,
} from "../models/profile.schema";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";

// ─────────────────────────────────────────────────────────────────────────────
// Query Keys
// ─────────────────────────────────────────────────────────────────────────────

export const profileKeys = {
  all: ["profile"] as const,
  info: () => [...profileKeys.all, "info"] as const,
  myCourses: () => [...profileKeys.all, "my-courses"] as const,
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /profile
// ─────────────────────────────────────────────────────────────────────────────

export const useProfile = () =>
  useQuery({
    queryKey: profileKeys.info(),
    queryFn: async () => {
      const data = await profileRepo.getProfile();
      return profileAdapter.toProfileUser(data);
    },
    staleTime: 1000 * 60 * 5, // 5 min
  });

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  const { t } = useTranslation("profile");

  return useMutation({
    mutationFn: (data: UpdateProfileInput) => profileRepo.updateProfile(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: profileKeys.info() });
      toast.success(t("settings.updateSuccess"));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("settings.updateError"));
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update-password
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdatePassword = () => {
  const { t } = useTranslation("profile");

  return useMutation({
    mutationFn: (data: UpdatePasswordInput) => profileRepo.updatePassword(data),
    onSuccess: () => {
      toast.success(t("settings.passwordSuccess"));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("settings.passwordError"));
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update-language
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdateLanguage = () => {
  return useMutation({
    mutationFn: (lang: "ar" | "en") => profileRepo.updateLanguage({ lang }),
  });
};

import { cookies } from "@/core/lib/cookies";

// ─────────────────────────────────────────────────────────────────────────────
// POST /profile/logout
// ─────────────────────────────────────────────────────────────────────────────

export const useLogout = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => profileRepo.logout(),
    onSuccess: () => {
      // Clear all cached data on logout
      qc.clear();
      cookies.remove("auth_token");
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE /profile/delete-account
// ─────────────────────────────────────────────────────────────────────────────

export const useDeleteAccount = () => {
  const qc = useQueryClient();
  const { t } = useTranslation("profile");

  return useMutation({
    mutationFn: (data: DeleteAccountInput) => profileRepo.deleteAccount(data),
    onSuccess: () => {
      qc.clear();
      cookies.remove("auth_token");
      toast.success(t("settings.deleteSuccess"));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("settings.deleteError"));
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /my-courses
// ─────────────────────────────────────────────────────────────────────────────

export const useMyCourses = () => {
  const { data: user } = useProfile();
  const isLoggedIn = !!user;

  return useQuery({
    queryKey: profileKeys.myCourses(),
    queryFn: async () => {
      const response = await profileRepo.getMyCourses();
      return {
        courses: profileAdapter.toMyCourseList(response.data || []),
        paginate: response.paginate,
      };
    },
    enabled: isLoggedIn,
  });
};

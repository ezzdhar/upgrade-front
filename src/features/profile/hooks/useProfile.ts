import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileRepo } from "../api/profile.repo";
import { profileAdapter } from "../models/profile.adapter";
import {
  UpdateProfileInput,
  UpdatePasswordInput,
  DeleteAccountInput,
} from "../models/profile.schema";
import { toast } from "react-hot-toast";
import { useParams } from "next/navigation";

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

export const useProfile = () => {
  const { locale } = useParams();

  return useQuery({
    queryKey: [...profileKeys.info(), locale],
    queryFn: async () => {
      const data = await profileRepo.getProfile();
      return profileAdapter.toProfileUser(data);
    },
    staleTime: 1000 * 60 * 5, // 5 min
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdateProfile = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileInput) => profileRepo.updateProfile(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: profileKeys.info() });
      toast.success("Profile updated successfully!");
    },
    onError: (err: Error) => {
      toast.error(err.message);
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update-password
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdatePassword = () => {
  return useMutation({
    mutationFn: (data: UpdatePasswordInput) => profileRepo.updatePassword(data),
    onSuccess: () => {
      toast.success("Password updated successfully!");
    },
    onError: (err: Error) => {
      toast.error(err.message);
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT /profile/update-language
// ─────────────────────────────────────────────────────────────────────────────

export const useUpdateLanguage = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (lang: "ar" | "en") => profileRepo.updateLanguage({ lang }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: profileKeys.info() });
    },
  });
};

import { cookies } from "@/core/lib/cookies";

// ─────────────────────────────────────────────────────────────────────────────
// POST /profile/logout
// ─────────────────────────────────────────────────────────────────────────────

export const useLogout = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => {
      // Signal to api-client that this 401 is intentional (voluntary logout)
      sessionStorage.setItem("voluntary_logout", "true");
      return profileRepo.logout();
    },
    onSuccess: () => {
      qc.clear();
      cookies.remove("auth_token");
    },
    onError: () => {
      // Even on error, clear local session — flag already handled by api-client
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

  return useMutation({
    mutationFn: (data: DeleteAccountInput) => profileRepo.deleteAccount(data),
    onSuccess: () => {
      qc.clear();
      cookies.remove("auth_token");
      toast.success("Account deleted successfully!");
    },
    onError: (err: Error) => {
      toast.error(err.message);
    },
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// GET /my-courses
// ─────────────────────────────────────────────────────────────────────────────

export const useMyCourses = () => {
  const { data: user } = useProfile();
  const isLoggedIn = !!user;
  const { locale } = useParams();

  return useQuery({
    queryKey: [...profileKeys.myCourses(), locale],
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

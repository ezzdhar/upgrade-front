/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from "@tanstack/react-query";
import { authRepo } from "../api/auth.repo";
import { authAdapter } from "../models/auth.adapter";
import {
  LoginInput,
  RegisterInput,
  VerifyCodeInput,
  SendCodeInput,
  ResetPasswordInput,
} from "../models/auth.schema";
import { cookies } from "@/core/lib/cookies";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: LoginInput) => {
      const response = await authRepo.login(data);
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      if (data?.token) {
        cookies.set("auth_token", data.token);
      }
      toast.success(
        data?.message ||
          (data?.user?.name
            ? `Welcome back, ${data.user.name}!`
            : "Login successful!"),
      );
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterInput) => {
      const response = await authRepo.register(data);
      if (!response) return null;
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      toast.success(data?.message || "Registration successful!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useVerifyCode = (options?: { skipLogin?: boolean }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: VerifyCodeInput) => {
      const response = await authRepo.verifyCode(data);
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      if (data?.token && !options?.skipLogin) {
        cookies.set("auth_token", data.token);
      }
      toast.success(data?.message || "Verification successful!");
      if (!options?.skipLogin) {
        queryClient.invalidateQueries({ queryKey: ["profile"] });
      }
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useSendCode = () => {
  return useMutation({
    mutationFn: (data: SendCodeInput) => authRepo.sendCode(data),
    onSuccess: (data: any) => {
      toast.success(data?.message || "Verification code sent!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (data: ResetPasswordInput) => authRepo.resetPassword(data),
    onSuccess: (data: any) => {
      toast.success(data?.message || "Password reset successful!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

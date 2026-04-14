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
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";

import { cookies } from "@/core/lib/cookies";

export const useLogin = () => {
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: async (data: LoginInput) => {
      const response = await authRepo.login(data);
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      if (data?.token) {
        cookies.set("auth_token", data.token);
      }
      toast.success(t("auth.login_success"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("auth.login_failed"));
    },
  });
};

export const useRegister = () => {
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: async (data: RegisterInput) => {
      const response = await authRepo.register(data);
      if (!response) return null;
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: () => {
      toast.success(t("auth.register_success"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("auth.register_failed"));
    },
  });
};

export const useVerifyCode = () => {
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: async (data: VerifyCodeInput) => {
      const response = await authRepo.verifyCode(data);
      return authAdapter.toAuthResponse(response);
    },
    onSuccess: (data) => {
      if (data?.token) {
        cookies.set("auth_token", data.token);
      }
      toast.success(t("auth.verification_success"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("auth.verification_failed"));
    },
  });
};

export const useSendCode = () => {
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: (data: SendCodeInput) => authRepo.sendCode(data),
    onSuccess: () => {
      toast.success(t("auth.code_sent_success"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("auth.code_sent_failed"));
    },
  });
};

export const useResetPassword = () => {
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: (data: ResetPasswordInput) => authRepo.resetPassword(data),
    onSuccess: () => {
      toast.success(t("auth.password_reset_success"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("auth.password_reset_failed"));
    },
  });
};

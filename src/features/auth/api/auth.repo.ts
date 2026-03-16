import { apiClient } from "@/core/api/api-client";
import { objectToFormData } from "@/core/api/api-utils";
import { LoginInput, RegisterInput, VerifyCodeInput, AuthResponse } from "../models/auth.schema";

export const authRepo = {
  login: async (data: LoginInput): Promise<AuthResponse> => {
    return apiClient<AuthResponse>({
      endpoint: "/login",
      method: "POST",
      body: objectToFormData(data),
    });
  },

  register: async (data: RegisterInput): Promise<AuthResponse> => {
    return apiClient<AuthResponse>({
      endpoint: "/register",
      method: "POST",
      body: objectToFormData(data),
    });
  },

  verifyCode: async (data: VerifyCodeInput): Promise<AuthResponse> => {
    return apiClient<AuthResponse>({
      endpoint: "/verify-code",
      method: "POST",
      body: objectToFormData(data),
    });
  },
};

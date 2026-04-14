import { apiClient } from "@/core/api/api-client";
import { objectToFormData } from "@/core/api/api-utils";
import {
  LoginInput,
  RegisterInput,
  VerifyCodeInput,
  SendCodeInput,
  ResetPasswordInput,
  AuthResponse,
  User,
} from "../models/auth.schema";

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

  /**
   * GET /profile
   * Returns the current authenticated user's profile.
   * Requires auth_token cookie.
   */
  getProfile: async (): Promise<User> => {
    return apiClient<User>({
      endpoint: "/profile",
      method: "GET",
    });
  },

  /**
   * POST /logout
   * Clears the server session.
   */
  logout: async (): Promise<void> => {
    return apiClient<void>({
      endpoint: "/logout",
      method: "POST",
    });
  },

  sendCode: async (data: SendCodeInput): Promise<void> => {
    return apiClient<void>({
      endpoint: "/send/code",
      method: "POST",
      body: objectToFormData(data),
    });
  },

  resetPassword: async (data: ResetPasswordInput): Promise<void> => {
    return apiClient<void>({
      endpoint: "/reset/password",
      method: "POST",
      body: objectToFormData(data),
      headers: {
        password: data.password,
      },
    });
  },
};

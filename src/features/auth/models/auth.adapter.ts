/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthResponse, User } from "./auth.schema";

export const authAdapter = {
  /**
   * Normalize user data if needed (e.g., mapping snake_case from API to camelCase)
   */
  toUser: (data: User): User => {
    if (!data) return null as any;
    return {
      id: data.id,
      name: data.name,
      email: data.email,
      phone: data.phone,
      email_verified_at: data.email_verified_at,
      avatar: data.avatar,
    };
  },

  toAuthResponse: (data: AuthResponse): AuthResponse => {
    if (!data) return null as any;
    return {
      user: authAdapter.toUser(data.user),
      token: data.token,
      message: data.message,
    };
  },
};

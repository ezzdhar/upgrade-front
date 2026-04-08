/**
 * Auth Hooks — public barrel file
 *
 * Re-exports all auth hooks for easy imports elsewhere in the app:
 *   import { useLogin, useCurrentUser, useIsAuthenticated, useLogout } from "@/features/auth/hooks"
 */

export { useLogin, useRegister, useVerifyCode } from "./useAuth";
export { useCurrentUser, useIsAuthenticated, useLogout } from "./useCurrentUser";

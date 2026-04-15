/* eslint-disable @typescript-eslint/no-explicit-any */
import { IApiResponse } from "@/types/api.types";
import { ApiError } from "./api-error";

interface FetcherOptions extends RequestInit {
  endpoint: string;
  baseUrl?: string;
  revalidate?: number;
  tags?: string[];
  authToken?: string;
  fullResponse?: boolean;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

import { cookies } from "../lib/cookies";
import i18n from "../i18n";
import { toast } from "react-hot-toast";

/**
 * api-client (Refactored from legacy fetcher.ts)
 *
 * Features:
 * - Supports SSR and Client-side execution.
 * - Handles Bearer Token and HttpOnly Cookies for authentication.
 * - Centralized error handling using ApiError.
 * - Integrated with Next.js Cache (tags/revalidate).
 */
export async function apiClient<T = any>({
  endpoint,
  baseUrl = BASE_URL,
  revalidate,
  tags,
  ...options
}: FetcherOptions): Promise<T> {
  const url = `${baseUrl}${endpoint}`;

  // 1. Prepare Headers
  const headers = new Headers(options.headers);

  // Automatically add the 'lang' header based on current i18n language
  const currentLang = i18n.language || "ar";
  headers.set("lang", currentLang);
  headers.set("Accept", "application/json");

  // Automatically remove Content-Type if body is FormData so fetch can set the boundary
  if (options.body instanceof FormData) {
    headers.delete("Content-Type");
  } else if (!headers.has("Content-Type") && options.method !== "GET") {
    headers.set("Content-Type", "application/json");
  }

  // 2. Authentication
  const token = options.authToken || cookies.get("auth_token");
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // NOTE: Authentication is also handled via HttpOnly cookies if present.
  if (!options.credentials) {
    options.credentials = "include";
  }

  // 2. Fetch Call
  const res = await fetch(url, {
    ...options,
    headers,
    next: {
      revalidate: revalidate,
      tags: tags,
    },
  });

  // 3. Handle 204 No Content
  if (res.status === 204) return null as any;

  // 4. Parse Response
  let result: IApiResponse<T>;
  try {
    result = await res.json();
  } catch {
    if (res.ok) return null as any;
    throw new ApiError(res.status, `Failed to parse response from ${endpoint}`);
  }

  // 5. Handle Errors (based on status or success flag)
  if (!res.ok || !result.success) {
    if (res.status === 401 && typeof window !== "undefined") {
      // Clear invalid session
      cookies.remove("auth_token");

      // Skip toast if the user intentionally logged out
      const isVoluntaryLogout = sessionStorage.getItem("voluntary_logout");
      if (isVoluntaryLogout) {
        sessionStorage.removeItem("voluntary_logout");
        return null as any;
      }

      const authAlertKey = "auth_session_expired_alert_shown";
      const alreadyShown = sessionStorage.getItem(authAlertKey);

      if (!alreadyShown) {
        sessionStorage.setItem(authAlertKey, "true");
        // Notify parent/header to open login
        window.dispatchEvent(new CustomEvent("trigger-login"));
        toast.error(
          i18n.t("common:auth.session_expired") ||
            "Session expired. Please log in.",
          { id: "session-expired" },
        );
      }
    }

    const message =
      result?.message ||
      result?.messages?.[0]?.text ||
      `Request failed with status ${res.status}`;

    throw new ApiError(res.status, message, result.errors, result.messages);
  }

  // 6. Final success check for business logic errors even with 200 OK
  if (result.messages?.length > 0 && result.messages[0].type === 1) {
    throw new ApiError(
      200,
      result.messages[0].text || "Business logic error",
      undefined,
      result.messages,
    );
  }

  // If the caller explicitly asked for the full response (e.g., to get paginate metadata)
  if (options.fullResponse) {
    return result as any;
  }

  return result.data as T;
}

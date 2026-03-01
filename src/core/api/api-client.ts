/* eslint-disable @typescript-eslint/no-explicit-any */
import { ApiError } from "./api-error";

// This is the shape expected from the backend based on your existing fetcher
export interface IApiResponse<T = any> {
  data: T;
  messages: { text: string; type: number }[];
  success: boolean;
  statusCode: number;
  errors?: Record<string, string[]>; // For validation errors (400)
}

interface FetcherOptions extends RequestInit {
  endpoint: string;
  baseUrl?: string;
  revalidate?: number;
  tags?: string[];
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

/**
 * api-client (Refactored from legacy fetcher.ts)
 *
 * Features:
 * - Supports SSR and Client-side execution.
 * - Handles HttpOnly Cookies for authentication via middleware/headers.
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
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // NOTE: Authentication is handled via HttpOnly cookies.
  // In Next.js App Router:
  // - On Server: We can pass cookies using 'cookies()' from next/headers if needed,
  //   or the browser sends them automatically for same-origin.
  // - On Client: The browser sends cookies automatically.
  // If the API is on a different domain, we must ensure 'credentials: include'.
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
  if (res.status === 204) return null as T;

  // 4. Parse Response
  let result: IApiResponse<T>;
  try {
    result = await res.json();
  } catch (e) {
    // If it's not JSON but res is okay, it might be an edge case.
    if (res.ok) return null as T;
    throw new ApiError(res.status, `Failed to parse response from ${endpoint}`);
  }

  // 5. Handle Errors (based on status or success flag)
  if (!res.ok || !result.success) {
    const message =
      result?.messages?.[0]?.text || `Request failed with status ${res.status}`;

    // Throw centralized ApiError
    throw new ApiError(res.status, message, result.errors, result.messages);
  }

  // 6. Final success check for business logic errors even with 200 OK
  if (result.messages?.length > 0 && result.messages[0].type === 1) {
    // Type 1 = Error based on legacy code
    throw new ApiError(
      200,
      result.messages[0].text || "Business logic error",
      undefined,
      result.messages,
    );
  }

  return result.data as T;
}

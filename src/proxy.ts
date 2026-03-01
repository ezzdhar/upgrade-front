import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const supportedLngs = ["en", "ar"];
const defaultLng = "en";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Skip if it's not the root path /
  if (pathname !== "/") return NextResponse.next();

  // 2. Determine the locale
  let locale = defaultLng;

  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    // Basic detection: find the first supported language in the header
    const preferredLocale = acceptLanguage
      .split(",")
      .map((lng) => lng.split(";")[0].split("-")[0].trim().toLowerCase())
      .find((lng) => supportedLngs.includes(lng));

    if (preferredLocale) {
      locale = preferredLocale;
    }
  }

  // 3. Redirect to /[locale]
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  matcher: [
    // Match only the root path
    "/",
  ],
};

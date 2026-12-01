import { NextResponse, type NextRequest } from "next/server";
import {
  DETECT_BROWSER_LOCALE,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  detectLocale,
  isLocale,
} from "@/lib/i18n/config";

/**
 * Every page lives under `/<locale>/…`, so unprefixed URLs are redirected to the
 * reader's preferred language: an explicit cookie choice wins, then (when
 * `DETECT_BROWSER_LOCALE` is on) the browser's `Accept-Language` header, then
 * `DEFAULT_LOCALE` — Bahasa Indonesia.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const segments = pathname.split("/");
  const first = segments[1];

  if (isLocale(first)) {
    return NextResponse.next();
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang = isLocale(cookieLocale)
    ? cookieLocale
    : detectLocale(
        undefined,
        DETECT_BROWSER_LOCALE ? request.headers.get("accept-language") : null,
      );

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
  url.search = search;

  const response = NextResponse.redirect(url);
  response.cookies.set({
    name: LOCALE_COOKIE,
    value: lang,
    path: "/",
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  // Skip framework internals, the generated metadata routes, and anything that
  // looks like a static file (has an extension).
  matcher: [
    "/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};

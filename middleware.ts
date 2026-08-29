import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next/static|_next/image|icons|illustrations|favicon.ico|sw.js|robots.txt|sitemap.xml|manifest.webmanifest).*)"],
};

const COOKIE = "parivahan-region";

/**
 * Starts a fresh visit in Karnataka, the complete default dataset for this prototype.
 * A saved state choice or an explicit browser-location action always overrides it.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.cookies.has(COOKIE)) return response;

  response.cookies.set(COOKIE, "KA", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });
  return response;
}

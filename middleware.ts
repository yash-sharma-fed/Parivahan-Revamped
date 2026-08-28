import { NextResponse, type NextRequest } from "next/server";
import { rtoCodeFromIsoRegion } from "@/lib/locale/regions";

export const config = {
  matcher: ["/((?!_next/static|_next/image|icons|illustrations|favicon.ico|sw.js|robots.txt|sitemap.xml|manifest.webmanifest).*)"],
};

const COOKIE = "parivahan-region";

/**
 * Seeds the region from the edge geolocation header so a first-time visitor lands on their
 * own state without being asked. It is a hint only: the client overrides it from a saved
 * choice, and the state dialog always wins. Nothing about the visitor is stored server side.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.cookies.has(COOKIE)) return response;

  const isoRegion = request.headers.get("x-vercel-ip-country-region");
  const country = request.headers.get("x-vercel-ip-country");
  const code = country === "IN" ? rtoCodeFromIsoRegion(isoRegion) : null;

  response.cookies.set(COOKIE, code ?? "", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });
  return response;
}

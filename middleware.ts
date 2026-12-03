import { NextRequest, NextResponse } from "next/server";

const PRIMARY_HOST = "www.onchwatiadvocates.com";
const ALIASES = new Set([
  "onchwatiadvocates.co.ke",
  "www.onchwatiadvocates.co.ke",
  "onchwatiadvocates.com",
]);

/** Consolidate both owned domains and the apex .com host on one canonical URL. */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (host && ALIASES.has(host) && host !== PRIMARY_HOST) {
    const destination = request.nextUrl.clone();
    destination.hostname = PRIMARY_HOST;
    destination.port = "";
    destination.protocol = "https:";
    return NextResponse.redirect(destination, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|favicon-32.png|favicon-48.png).*)"],
};

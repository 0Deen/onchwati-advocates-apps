
import { NextRequest, NextResponse } from "next/server";

const DOMAIN_REDIRECTS: Record<string, string> = {
  "onchwatiadvocates.co.ke": "www.onchwatiadvocates.co.ke",
  "onchwatiadvocates.com": "www.onchwatiadvocates.com",
};

/** Redirect each apex domain to its own www hostname. */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();

  if (host && Object.prototype.hasOwnProperty.call(DOMAIN_REDIRECTS, host)) {
    const destination = request.nextUrl.clone();
    destination.hostname = DOMAIN_REDIRECTS[host];
    destination.port = "";
    destination.protocol = "https:";

    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|favicon-32.png|favicon-48.png).*)"],
};

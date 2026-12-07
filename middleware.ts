import { NextRequest, NextResponse } from "next/server";
import { extractSubdomain } from "./lib/subdomains";

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const host = request.headers.get("host");

  // Determine if this is a product tool subdomain
  const toolSlug = extractSubdomain(host);

  if (toolSlug) {
    // If request is for root of the subdomain (e.g. notchly.trexoo.ai/),
    // rewrite internally to /[slug]
    if (url.pathname === "/" || url.pathname === "") {
      const rewriteUrl = new URL(`/${toolSlug}`, request.url);
      return NextResponse.rewrite(rewriteUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, downloads, or static files with extension
     */
    "/((?!_next/static|_next/image|favicon.ico|images/|downloads/|.*\\..*).*)",
  ],
};

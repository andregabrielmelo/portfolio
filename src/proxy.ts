import { NextResponse, type NextRequest } from "next/server";

// The pages live under app/[lang]. Portuguese is served at the root without a prefix, English under
// /en: a request for anything else is rewritten to /pt internally, and /pt URLs redirect to the
// root so each page has one address.
export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === "/en" || pathname.startsWith("/en/")) {
        return NextResponse.next();
    }

    const url = request.nextUrl.clone();

    if (pathname === "/pt" || pathname.startsWith("/pt/")) {
        url.pathname = pathname.slice("/pt".length) || "/";
        return NextResponse.redirect(url, 308);
    }

    url.pathname = `/pt${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
}

export const config = {
    // Skips Next's own files, anything with an extension (public/, sitemap.xml, robots.txt) and
    // the Open Graph images, which are addressed with their locale already (/pt/opengraph-image).
    matcher: ["/((?!_next/|api/|.*\\..*|[a-z]{2}/opengraph-image).*)"],
};

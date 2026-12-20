import { NextResponse, type NextRequest } from "next/server";
import { resolveSiteMode } from "@/lib/config";

/**
 * Access control for the commercial site while SITE_MODE=stealth.
 * /preview (commercial homepage) and /talent need HTTP Basic Auth until launch.
 * In commercial mode /preview simply redirects to the live homepage.
 */
function safeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

export function proxy(req: NextRequest) {
  const commercial = resolveSiteMode(process.env) === "commercial";
  const { pathname } = req.nextUrl;

  if (commercial) {
    if (pathname.startsWith("/preview")) return NextResponse.redirect(new URL("/", req.url));
    return NextResponse.next();
  }

  const user = process.env.PREVIEW_USERNAME?.trim();
  const pass = process.env.PREVIEW_PASSWORD?.trim();
  if (!user || !pass) {
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow" } });
  }

  const header = req.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(":");
      if (safeEqual(u, user) && safeEqual(rest.join(":"), pass)) {
        const res = NextResponse.next();
        res.headers.set("X-Robots-Tag", "noindex, nofollow");
        res.headers.set("Cache-Control", "private, no-store");
        return res;
      }
    } catch {
      /* fall through */
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="C6 preview", charset="UTF-8"', "X-Robots-Tag": "noindex, nofollow" },
  });
}

export const config = { matcher: ["/preview/:path*", "/talent/:path*"] };

import { unsealData } from "iron-session";
import { NextRequest, NextResponse } from "next/server";
import { sessionOptions } from "@/lib/session";
import type { SessionData } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const cookieName = sessionOptions.cookieName ?? "iron-session";
    const cookieValue = request.cookies.get(cookieName)?.value;

    if (!cookieValue) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      const session = await unsealData<SessionData>(cookieValue, {
        password: sessionOptions.password as string,
      });
      if (!session.isLoggedIn) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};

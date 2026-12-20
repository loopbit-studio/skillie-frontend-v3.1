import { NextResponse, type NextRequest } from "next/server"

import { backendUrl } from "@/lib/api/server-url"

// Must match the backend's SESSION_COOKIE. The cookie is encrypted with a
// key only the backend has, so this file can only see whether it is there.
const SESSION_COOKIE = "skillie_session"

/** Ask the backend whether the cookie is a valid session. "unknown" when it can't say right now. */
async function checkSession(request: NextRequest): Promise<"valid" | "invalid" | "unknown"> {
  try {
    const response = await fetch(`${backendUrl()}/api/auth/me`, {
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (response.ok) return "valid"
    return response.status === 401 ? "invalid" : "unknown"
  } catch {
    return "unknown"
  }
}

// Optimistic checks only. Pages still verify through the backend.
export async function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE)
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/dashboard") && !hasSession) {
    return NextResponse.redirect(new URL("/login", request.nextUrl))
  }

  // Not /signup/verify: a signed-in person may still confirm another account.
  if ((pathname === "/login" || pathname === "/signup") && hasSession) {
    const session = await checkSession(request)
    if (session === "valid") {
      return NextResponse.redirect(new URL("/dashboard", request.nextUrl))
    }
    // A backend problem says nothing about the session, so keep the cookie.
    if (session === "unknown") return NextResponse.next()
    // An expired or unreadable cookie: drop it so /dashboard and /login
    // don't keep sending the person to each other.
    const response = NextResponse.next()
    response.cookies.delete(SESSION_COOKIE)
    return response
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
}

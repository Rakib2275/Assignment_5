import { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { jwtUtils } from "./utils/jwt";
import { getNewAccessToken } from "./service/refreshToken";

const AUTH_ROUTES = ["/login", "/register", "/auth/login", "/auth/register"];

const PUBLIC_ROUTES = ["/", "/news", "/properties", "/payment/success", "/payment/cancel"];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Create response
  const response = NextResponse.next();

  // Get cookies from request
  let accessToken = request.cookies.get("accessToken")?.value;

  const refreshToken = request.cookies.get("refreshToken")?.value;

  // JWT Secrets
  const accessSecret = process.env.JWT_ACCESS_SECRET;
  const refreshSecret = process.env.JWT_REFRESH_SECRET;

  // Prevent undefined JWT secret
  if (!accessSecret || !refreshSecret) {
    console.error("JWT secrets are missing from environment variables");

    return response;
  }

  // Verify access token
  let decodedAccessToken = accessToken
    ? jwtUtils.verifyToken(accessToken, accessSecret)
    : null;

  // Verify refresh token
  const decodedRefreshToken = refreshToken
    ? jwtUtils.verifyToken(refreshToken, refreshSecret)
    : null;

  // Refresh access token
  if (
    !decodedAccessToken?.success &&
    decodedRefreshToken?.success
  ) {
    const result = await getNewAccessToken();

    if (result.success) {
      const newAccessToken = result.data.accessToken;

      // Set new access token in response cookie
      response.cookies.set(
        "accessToken",
        newAccessToken,
        {
          httpOnly: true,
          maxAge: 60 * 60 * 24,
          sameSite: "lax",
          path: "/",
        }
      );

      accessToken = newAccessToken;

      // Verify new access token
      decodedAccessToken = jwtUtils.verifyToken(
        newAccessToken,
        accessSecret
      );
    }
  }

  // User role
  let userRole: string | null = null;

  // If access token is invalid
  if (!decodedAccessToken?.success) {
    response.cookies.delete("accessToken");
  }

  // Get user role
  if (
    decodedAccessToken?.success &&
    decodedAccessToken.data
  ) {
    userRole = (decodedAccessToken.data as JwtPayload)
      .role as string;
  }

  // Check auth routes
  const isAuthRoute = AUTH_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/")
  );

  // Check public routes
  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(route + "/")
  );

  // Logged in user trying to access login/register
  if (accessToken && isAuthRoute) {
    if (userRole === "USER") {
      return NextResponse.redirect(
        new URL("/dashboard", request.url)
      );
    }

    if (userRole === "ADMIN") {
      return NextResponse.redirect(
        new URL("/admin-dashboard", request.url)
      );
    }

    if (userRole === "AUTHOR") {
      return NextResponse.redirect(
        new URL("/author-dashboard", request.url)
      );
    }

    return NextResponse.redirect(
      new URL("/", request.url)
    );
  }

  // Protect private routes
  if (
    !accessToken &&
    !isPublicRoute &&
    !isAuthRoute
  ) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  // USER authorization
  if (
    pathname.startsWith("/dashboard") &&
    userRole !== "USER"
  ) {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  // ADMIN authorization
  if (
    pathname.startsWith("/admin-dashboard") &&
    userRole !== "ADMIN"
  ) {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  // AUTHOR authorization
  if (
    pathname.startsWith("/author-dashboard") &&
    userRole !== "AUTHOR"
  ) {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)",
  ],
};
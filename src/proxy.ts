import {
  convexAuthNextjsMiddleware,
  createRouteMatcher,
  nextjsMiddlewareRedirect,
} from "@convex-dev/auth/nextjs/server"
import {
  isByPassRoutes,
  isProtectedRoutes,
  isPublicRoutes,
} from "./lib/permissions"

const byPassMatcher = createRouteMatcher(isByPassRoutes)
const publicMatcher = createRouteMatcher(isPublicRoutes)
const protectedMatcher = createRouteMatcher(isProtectedRoutes)

export const proxy = convexAuthNextjsMiddleware(
  async (req, { convexAuth }) => {
    if (byPassMatcher(req)) return

    const authed = await convexAuth.isAuthenticated()

    if (publicMatcher(req) && authed) {
      return nextjsMiddlewareRedirect(req, "/dashboard")
    }

    if (protectedMatcher(req) && !authed) {
      return nextjsMiddlewareRedirect(req, "/sign-in")
    }

    return
  },
  {
    cookieConfig: { maxAge: 60 * 60 * 24 * 30 },
  }
)

export const config = {
  // The following matcher runs middleware on all routes
  // except static assets.
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
}

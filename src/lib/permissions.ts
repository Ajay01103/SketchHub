export const isByPassRoutes = [
  "/api/polar/webhook",
  "/api/inngest(.*)",
  "/api/auth(.*)",
  "/convex(.*)",
]

export const isPublicRoutes = ["/sign-in", "/sign-up", "/"]
export const isProtectedRoutes = ["/dashboard(.*)"]

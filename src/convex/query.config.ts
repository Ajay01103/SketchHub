import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server"
import { preloadQuery } from "convex/nextjs"
import { type ConvexUserRaw, normalizeProfile } from "@/types/user"
import { api } from "../../convex/_generated/api"
import type { Id } from "../../convex/_generated/dataModel"

export const ProfileQuery = async () => {
  return await preloadQuery(
    api.user.getCurrentUser,
    {},
    { token: await convexAuthNextjsToken() }
  )
}

export const SubscriptionsEntitlementQuery = async () => {
  const rawProfile = await ProfileQuery()
  const profile = normalizeProfile(
    rawProfile._valueJSON as unknown as ConvexUserRaw | null
  )

  const entitlement = await preloadQuery(
    api.subscriptions.hasEntitlement,
    {
      userId: profile?.id as Id<"users">,
    },
    {
      token: await convexAuthNextjsToken(),
    }
  )

  return { entitlement, profileName: profile?.name }
}

import { redirect } from "next/navigation"
import { SubscriptionsEntitlementQuery } from "@/convex/query.config"
import { combinedSlug } from "@/lib/utils"

const DahboardPage = async () => {
  const { entitlement, profileName } = await SubscriptionsEntitlementQuery()

  if (!entitlement._valueJSON) {
    // TODO: redirect to billing
    redirect(`/dashboard/${combinedSlug(profileName as string)}`)
  }

  redirect(`/dashboard/${combinedSlug(profileName as string)}`)
}

export default DahboardPage

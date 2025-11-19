import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { SubscriptionsEntitlementQuery } from "@/convex/query.config"
import { combinedSlug } from "@/lib/utils"

interface Props {
  children: React.ReactNode
}

const Layout = async ({ children }: Props) => {
  const { profileName, entitlement } = await SubscriptionsEntitlementQuery()

  //   if (!entitlement._valueJSON) {
  //     // TODO: remove billing hardcoded path
  //     redirect(`/dashboard/${combinedSlug(profileName as string)}`)
  //   }

  return (
    <div className="grid grid-cols-1">
      <Navbar />
      {children}
    </div>
  )
}

export default Layout

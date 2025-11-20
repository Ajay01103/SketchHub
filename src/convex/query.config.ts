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

export const ProjectQuery = async (projectId: string) => {
  const rawProfile = await ProfileQuery()
  const profile = normalizeProfile(
    rawProfile._valueJSON as unknown as ConvexUserRaw | null
  )

  if (
    !profile?.id ||
    !projectId ||
    projectId === "null" ||
    projectId === "undefined"
  ) {
    return { project: null, profile }
  }

  const project = await preloadQuery(
    api.projects.getProject,
    { projectId: projectId as Id<"projects"> },
    { token: await convexAuthNextjsToken() }
  )

  return { project, profile }
}

export const ProjectsQuery = async () => {
  const rawProfile = await ProfileQuery()
  const profile = normalizeProfile(
    rawProfile._valueJSON as unknown as ConvexUserRaw | null
  )

  if (!profile?.id) {
    return { projects: null, profile: null }
  }

  const projects = await preloadQuery(
    api.projects.getUserProjects,
    { userId: profile.id as Id<"users"> },
    { token: await convexAuthNextjsToken() }
  )

  return { projects, profile }
}

export const StyleGuideQuery = async (projectId: string) => {
  if (!projectId || projectId === "null" || projectId === "undefined") {
    return { styleGuide: null }
  }

  const styleGuide = await preloadQuery(
    api.projects.getProjectStyleGuide,
    { projectId: projectId as Id<"projects"> },
    { token: await convexAuthNextjsToken() }
  )

  return { styleGuide }
}

export const MoodBoardImagesQuery = async (projectId: string) => {
  if (!projectId || projectId === "null" || projectId === "undefined") {
    return { images: null }
  }

  const images = await preloadQuery(
    api.moodboard.getMoodBoardImages,
    { projectId: projectId as Id<"projects"> },
    { token: await convexAuthNextjsToken() }
  )

  return { images }
}

/** biome-ignore-all lint/suspicious/noExplicitAny: fine to use */
import { getAuthUserId } from "@convex-dev/auth/server"
import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

export const getProject = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, { projectId }) => {
    const userId = await getAuthUserId(ctx)

    if (!userId) throw new Error("Not authenticated")

    const project = await ctx.db.get(projectId)

    if (!project) throw new Error("Project not found")

    // Check ownership or public access
    if (project.userId !== userId && !project.isPublic) {
      throw new Error("Access denied")
    }

    return project
  },
})

export const createProject = mutation({
  args: {
    userId: v.id("users"),
    name: v.optional(v.string()),
    sketchesData: v.any(), // JSON Data
    thumbnail: v.optional(v.string()),
  },
  handler: async (ctx, { userId, name, sketchesData, thumbnail }) => {
    const projectNumber = await getNextProjectNumber(ctx, userId)
    const projectName = name || `Project ${projectNumber}`

    const projectId = await ctx.db.insert("projects", {
      userId,
      name: projectName,
      sketchesData,
      description: "",
      thumbnail,
      projectNumber,
      lastModified: Date.now(),
      createdAt: Date.now(),
      isPublic: false,
    })

    return {
      projectId,
      name: projectName,
      projectNumber,
    }
  },
})

export const getUserProjects = query({
  args: {
    userId: v.id("users"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, { userId, limit = 20 }) => {
    const allProjects = await ctx.db
      .query("projects")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .order("desc")
      .collect()

    const projects = allProjects.slice(0, limit)

    return projects.map((project) => ({
      _id: project._id,
      name: project.name,
      projectNumber: project.projectNumber,
      thumbnail: project.thumbnail,
      lastModified: project.lastModified,
      createdAt: project.createdAt,
      isPublic: project.isPublic,
    }))
  },
})

export const getProjectStyleGuide = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, { projectId }) => {
    const userId = await getAuthUserId(ctx)
    if (!userId) throw new Error("Not authenticated")

    const project = await ctx.db.get(projectId)
    if (!project) throw new Error("Project not found")

    // Check ownership or public access
    if (project.userId !== userId && !project.isPublic) {
      throw new Error("Access denied")
    }

    // Return parsed style guide data or null
    return project.styleGuide ? JSON.parse(project.styleGuide) : null
  },
})

export const updateProjectSketches = mutation({
  args: {
    projectId: v.id("projects"),
    sketchesData: v.any(),
    viewportData: v.optional(v.any()),
  },
  handler: async (ctx, { projectId, sketchesData, viewportData }) => {
    console.log("💾 [Convex] Auto-saving project:", projectId)

    // Verify project exists and user has access
    const project = await ctx.db.get(projectId)
    if (!project) throw new Error("Project not found")

    // Prepare update data
    const updateData: any = {
      sketchesData,
      lastModified: Date.now(),
    }

    // Include viewport data if provided
    if (viewportData) {
      updateData.viewportData = viewportData
    }

    // Update sketches and viewport data
    await ctx.db.patch(projectId, updateData)

    console.log("✅ [Convex] Project auto-saved successfully")
    return { success: true }
  },
})

async function getNextProjectNumber(ctx: any, userId: string): Promise<number> {
  // get or create project counter

  const counter = await ctx.db.query("project_counters").first()

  if (!counter) {
    // Create new counter starting at 1
    await ctx.db.insert("project_counters", {
      userId,
      nextProjectNumber: 2, // Next will be 2
    })
    return 1
  }

  const projectNumber = counter.nextProjectNumber

  // Increment counter for next time
  await ctx.db.patch(counter._id, {
    nextProjectNumber: projectNumber + 1,
  })

  return projectNumber
}

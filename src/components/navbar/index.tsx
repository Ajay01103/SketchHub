"use client"

import { useQuery } from "convex/react"
import { CircleQuestionMark, Hash, LayoutTemplate, User } from "lucide-react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { useAppSelector } from "@/redux/store"
import { api } from "../../../convex/_generated/api"
import type { Id } from "../../../convex/_generated/dataModel"
import { CreateProject } from "../buttons/project"
import { Autosave } from "../canvas/autosave"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Button } from "../ui/button"

type TabProps = {
  label: string
  href: string
  icon?: React.ReactNode
}

export const Navbar = () => {
  const params = useSearchParams()
  const pathname = usePathname()
  const projectId = params.get("project")
  const hasCanvas = pathname.includes("canvas")
  const hasStyleGuide = pathname.includes("style-guide")

  const me = useAppSelector((state) => state.profile.user)

  const project = useQuery(
    api.projects.getProject,
    projectId && projectId !== "null" && projectId !== "undefined"
      ? { projectId: projectId as Id<"projects"> }
      : "skip"
  )

  // Safety check - don't render if user data isn't loaded yet
  // maybe try router refresh or timeout
  if (!me || !me.name) {
    return (
      <div className="h-16 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="flex items-center justify-center h-full">
          <div className="text-sm text-muted-foreground">Loading...</div>
        </div>
      </div>
    )
  }

  const tabs: TabProps[] = [
    {
      label: "Canvas",
      href: `/dashboard/${me.name}/canvas?project=${projectId}`,
      icon: <Hash className="h-4 w-4" />,
    },
    {
      label: "Style Guide",
      href: `/dashboard/${me.name}/style-guide?project=${projectId}`,
      icon: <LayoutTemplate className="h-4 w-4" />,
    },
  ]
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 p-6 fixed top-0 left-0 right-0">
      <div className="flex items-center gap-4">
        <Link
          href={`/dashboard/${me.name}`}
          className="w-8 h-8 rounded-full border-3 border-white bg-black flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-white"></div>
        </Link>

        {!hasCanvas ||
          (!hasStyleGuide && (
            <div className="lg:inline-block hidden rounded-full text-primary/60 border border-white/0.12 backdrop-blur-xl bg-white/8 px-4 py-2 text-sm saturate-150">
              Project / {project?.name}
            </div>
          ))}
      </div>

      <div className="lg:flex hidden items-center justify-center gap-2">
        <div className="flex items-center gap-2 backdrop-blur-xl bg-black/10 dark:bg-white/10 border border-black/12 dark:border-white/12 rounded-full p-2 saturate-150">
          {tabs.map((t) => {
            const isActive = pathname.includes(
              t.label.toLowerCase().replace(" ", "-")
            )
            return (
              <Link
                key={t.href}
                href={t.href}
                className={[
                  "group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent",
                ].join(" ")}>
                <span
                  className={
                    isActive
                      ? "opacity-100"
                      : "opacity-70 group-hover:opacity-100"
                  }>
                  {t.icon}
                </span>
                <span>{t.label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 justify-end">
        <span className="text-sm text-gray-500">TODO: Credits</span>
        <Button
          variant="secondary"
          className="rounded-full h-12 w-12 flex items-center justify-center backdrop-blur-xl bg-black/8 border border-white/12 saturate-150 hover:bg-black/12">
          <CircleQuestionMark className="size-5" />
        </Button>

        <Avatar className="size-12 ml-2">
          <AvatarImage src={me.image || ""} />
          <AvatarFallback>
            <User className="size-5 text-black" />
          </AvatarFallback>
        </Avatar>

        {hasCanvas && <Autosave />}

        {!hasCanvas && !hasStyleGuide && <CreateProject />}
      </div>
    </div>
  )
}

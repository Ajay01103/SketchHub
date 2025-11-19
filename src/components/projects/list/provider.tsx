/** biome-ignore-all lint/suspicious/noExplicitAny: fine to use */
"use client"

import { useEffect } from "react"
import { fetchProjectsSuccess } from "@/redux/slices/projects"
import { useAppDispatch } from "@/redux/store"

interface ProjectsProviderProps {
  children: React.ReactNode
  initialProjects: any // preloadQuery result with _valueJSON property
}

export const ProjectsProvider = ({
  children,
  initialProjects,
}: ProjectsProviderProps) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Initialize Redux state with SSR data
    if (initialProjects?._valueJSON) {
      const projectsData = initialProjects._valueJSON
      dispatch(
        fetchProjectsSuccess({
          projects: projectsData,
          total: projectsData.length,
        })
      )
    }
  }, [dispatch, initialProjects])

  return <>{children}</>
}

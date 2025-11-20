/** biome-ignore-all lint/suspicious/noExplicitAny: fine to use */
"use client"

import { useEffect } from "react"
import { loadProject } from "@/redux/slices/shapes"
import { restoreViewport } from "@/redux/slices/viewport"
import { useAppDispatch } from "@/redux/store"

interface ProjectProviderProps {
  children: React.ReactNode
  initialProject: any
}
export const ProjectProvider = ({
  children,
  initialProject,
}: ProjectProviderProps) => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (initialProject?._valueJSON?.sketchesData) {
      const projectData = initialProject._valueJSON

      // Load the sketches data into the shapes Redux state
      dispatch(loadProject(projectData.sketchesData))

      // Restore viewport position if available
      if (projectData.viewportData) {
        dispatch(restoreViewport(projectData.viewportData))
      }
    }
  }, [dispatch, initialProject])

  return <>{children}</>
}

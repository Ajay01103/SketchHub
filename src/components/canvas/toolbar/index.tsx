"use client"

import { HistoryPill } from "./history"
import { ToolBarShapes } from "./shapes"
import { ZoomBar } from "./zoom"

export const Toolbar = () => {
  return (
    <div className="fixed bottom-0 w-full grid grid-cols-3 z-50 p-5">
      <HistoryPill />
      <ToolBarShapes />
      <ZoomBar />
    </div>
  )
}

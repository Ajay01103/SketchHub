"use client"

import { ZoomIn, ZoomOut } from "lucide-react"
import { useDispatch } from "react-redux"
import { Button } from "@/components/ui/button"
import { useInfiniteCanvas } from "@/hooks/use-canvas"
import { setScale } from "@/redux/slices/viewport"

export const ZoomBar = () => {
  const dispatch = useDispatch()
  const { viewport } = useInfiniteCanvas()

  const handleZoomIn = () => {
    const newScale = Math.min(viewport.scale * 1.2, viewport.maxScale)
    dispatch(setScale({ scale: newScale }))
  }

  const handleZoomOut = () => {
    const newScale = Math.max(viewport.scale / 1.2, viewport.minScale)
    dispatch(setScale({ scale: newScale }))
  }

  return (
    <div className="col-span-1 flex justify-end items-center">
      <div className="flex items-center gap-1 backdrop-blur-xl bg-background/80 border border-border rounded-full p-3 shadow-sm saturate-150">
        <Button
          variant="ghost"
          size="lg"
          onClick={handleZoomOut}
          className="w-9 h-9 p-0 rounded-full cursor-pointer hover:bg-accent border border-transparent hover:border-border transition-all"
          title="Zoom Out">
          <ZoomOut className="w-4 h-4 text-muted-foreground" />
        </Button>

        <div className="text-center">
          <span className="text-sm font-mono leading-none text-muted-foreground">
            {Math.round(viewport.scale * 100)}%
          </span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleZoomIn}
          className="w-9 h-9 p-0 rounded-full cursor-pointer hover:bg-accent border border-transparent hover:border-border transition-all"
          title="Zoom In">
          <ZoomIn className="w-4 h-4 text-muted-foreground" />
        </Button>
      </div>
    </div>
  )
}

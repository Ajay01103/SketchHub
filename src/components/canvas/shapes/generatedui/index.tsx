/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: fine to use */
"use client"
import { Download, MessageCircle, Workflow } from "lucide-react"
import { LiquidGlassButton } from "@/components/buttons/liquid-glass"
import { useUpdateContainer } from "@/hooks/use-styles"
import type { GeneratedUIShape } from "@/redux/slices/shapes"

export const GeneratedUI = ({
  shape,
  toggleChat,
  generateWorkflow,
  exportDesign,
}: {
  shape: GeneratedUIShape
  toggleChat: (generatedUIId: string) => void
  generateWorkflow: (generatedUIId: string) => void
  exportDesign: (generatedUIId: string, element: HTMLElement | null) => void
}) => {
  const { sanitizeHtml, containerRef } = useUpdateContainer(shape)

  const handleToggleChat = () => {
    toggleChat(shape.id)
  }

  const handleGenerateWorkflow = () => {
    generateWorkflow(shape.id)
  }

  const handleExportDesign = () => {
    if (!shape.uiSpecData) {
      console.warn("No UI data to export")
      return
    }
    // Pass the actual DOM element for snapshot
    exportDesign(shape.id, containerRef.current)
  }

  return (
    <div
      ref={containerRef}
      className="absolute pointer-events-none"
      style={{
        left: shape.x,
        top: shape.y,
        width: shape.w,
        height: "auto", // Auto height to grow with content
      }}>
      <div
        className="w-full h-auto relative rounded-lg border border-border bg-background/80 backdrop-blur-sm shadow-lg"
        style={{
          padding: "16px",
          height: "auto", // Auto height to fit content
          minHeight: "120px", // Minimum height for empty state
          position: "relative", // Contain absolutely positioned elements
        }}>
        <div
          className="h-auto w-full"
          style={{
            pointerEvents: "auto",
            height: "auto",
            maxWidth: "100%", // Prevent horizontal overflow
            boxSizing: "border-box", // Include padding in calculations
          }}>
          {/* Button group for Design Chat, Workflow generation, and Export */}
          <div className="absolute -top-8 right-0 flex gap-2">
            <LiquidGlassButton
              size="sm"
              variant="subtle"
              onClick={handleExportDesign}
              disabled={!shape.uiSpecData}
              style={{ pointerEvents: "auto" }}>
              <Download size={12} />
              Export
            </LiquidGlassButton>
            <LiquidGlassButton
              size="sm"
              variant="subtle"
              onClick={handleGenerateWorkflow}
              style={{ pointerEvents: "auto" }}>
              <Workflow size={12} />
              Generate Workflow
            </LiquidGlassButton>
            <LiquidGlassButton
              size="sm"
              variant="subtle"
              onClick={handleToggleChat}
              style={{ pointerEvents: "auto" }}>
              <MessageCircle size={12} />
              Design Chat
            </LiquidGlassButton>
          </div>
          {shape.uiSpecData ? (
            <div
              className="h-auto"
              dangerouslySetInnerHTML={{
                __html: sanitizeHtml(shape.uiSpecData),
              }}
            />
          ) : (
            <div className="flex items-center justify-center p-8 text-muted-foreground">
              <div className="animate-pulse">Generating design...</div>
            </div>
          )}
        </div>
      </div>

      <div
        className="absolute -top-6 left-0 text-xs px-2 py-1 rounded whitespace-nowrap text-muted-foreground bg-background/90 border border-border"
        style={{ fontSize: "10px" }}>
        Generated UI
      </div>
    </div>
  )
}

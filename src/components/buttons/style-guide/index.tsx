/** biome-ignore-all lint/suspicious/noExplicitAny: fine to use */
"use client"
import { Loader2, Sparkles } from "lucide-react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { useStyleGuide } from "@/hooks/use-styles"

type Props = {
  images: any[]
  fileInputRef: React.RefObject<HTMLInputElement | null>
  projectId: string
}

export const GenerateStyleGuideButton = ({
  images,
  fileInputRef,
  projectId,
}: Props) => {
  const { handleGenerateStyleGuide, isGenerating } = useStyleGuide(
    projectId,
    images,
    fileInputRef
  )

  return (
    images.length > 0 && (
      <div className="flex justify-end">
        <Button
          className="rounded-full"
          onClick={handleGenerateStyleGuide}
          disabled={isGenerating || images.some((img) => img.uploading)}>
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing Images...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate with AI
            </>
          )}
        </Button>
      </div>
    )
  )
}

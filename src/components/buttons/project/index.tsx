import { Loader2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useProjectCreation } from "@/hooks/use-project"

export const CreateProject = () => {
  const { createProject, isCreating, canCreate } = useProjectCreation()
  return (
    <Button
      disabled={!canCreate || isCreating}
      onClick={() => createProject()}
      className="flex items-center gap-2 cursor-pointer rounded-full">
      {isCreating ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Plus className="size-4" />
      )}
      {isCreating ? "Creating..." : "New Project"}
    </Button>
  )
}

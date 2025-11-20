"use client"

import { Redo2, Undo2 } from "lucide-react"

export const HistoryPill = () => {
  return (
    <div className="col-span-1 flex justify-start items-center">
      <div
        className="inline-flex items-center rounded-full backdrop-blur-xl bg-background/80 border border-border shadow-sm p-2 saturate-150"
        aria-hidden>
        <span className="inline-grid h-9 w-9 place-items-center rounded-full hover:bg-accent transition-all cursor-pointer text-foreground">
          <Undo2
            size={18}
            className="opacity-80 stroke-[1.75]"
          />
        </span>

        <span className="mx-1 h-5 w-px rounded bg-border" />

        <span className="inline-grid h-9 w-9 place-items-center rounded-full hover:bg-accent transition-all cursor-pointer text-foreground">
          <Redo2
            size={18}
            className="opacity-80 stroke-[1.75]"
          />
        </span>
      </div>
    </div>
  )
}

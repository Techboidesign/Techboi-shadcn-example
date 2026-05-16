import type { ReactNode } from "react"

/**
 * Shared content column for dashboard routes — matches Home horizontal padding and vertical rhythm.
 */
export function PageColumn({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-8 px-6 pb-6 pt-0">
      {children}
    </div>
  )
}

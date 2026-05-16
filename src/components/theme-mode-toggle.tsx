"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"

const modes = [
  { value: "light" as const, label: "Light mode", Icon: Sun },
  { value: "dark" as const, label: "Dark mode", Icon: Moon },
  { value: "system" as const, label: "System theme", Icon: Monitor },
]

/**
 * Segmented light / dark / system control. Active segment uses semantic `primary` (brand green).
 */
export function ThemeModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div
        className="inline-flex h-8 w-fit shrink-0 gap-0.5 rounded-lg border border-border/50 bg-muted/30 p-0.5"
        aria-hidden
      />
    )
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="inline-flex w-fit items-center gap-0.5 rounded-lg border border-border/50 bg-muted/30 p-0.5 transition-[border-color,background-color] duration-200 ease-out"
    >
      {modes.map(({ value, label, Icon }) => {
        const isActive = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-md transition-all duration-200 ease-out",
              "text-muted-foreground hover:bg-background/80 hover:text-foreground active:scale-[0.96]",
              isActive &&
                "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:text-primary-foreground"
            )}
          >
            <Icon className="size-3.5 shrink-0" aria-hidden />
          </button>
        )
      })}
    </div>
  )
}

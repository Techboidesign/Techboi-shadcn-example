import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Wise UI / Figma (Memorisely × ShadCN): pill CTAs, 14px semibold · leading-5,
 * primary px-3 py-1.5 + gap-2 (8px), brand secondary mint via --brand-subtle-* tokens.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold leading-5 tracking-normal transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-none hover:bg-primary-hover active:bg-primary-pressed",
        destructive:
          "bg-destructive text-white shadow-none hover:bg-destructive/90 active:bg-destructive/85 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border border-border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-brand-subtle text-brand-subtle-foreground shadow-none hover:bg-brand-subtle-hover active:bg-brand-subtle-pressed",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "rounded-none bg-transparent text-primary underline-offset-4 shadow-none hover:bg-transparent hover:text-primary hover:underline dark:hover:bg-transparent",
      },
      size: {
        default: "py-1.5 px-3 has-[>svg]:gap-2",
        xs: "gap-1 rounded-full px-2 py-1 text-xs font-semibold leading-4 [&_svg:not([class*='size-'])]:size-3",
        sm: "gap-2 rounded-full px-3 py-1.5 text-sm font-semibold leading-5",
        lg: "gap-2 rounded-full px-4 py-2 text-base font-semibold leading-6",
        icon: "size-9 gap-0 p-0 [&_svg]:size-4",
        "icon-xs": "size-6 gap-0 rounded-full p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 gap-0 p-0",
        "icon-lg": "size-10 gap-0 p-0",
      },
    },
    compoundVariants: [
      {
        variant: "link",
        class:
          "!h-auto min-h-0 border-0 !p-0 font-semibold underline-offset-4 hover:underline",
      },
      {
        variant: "ghost",
        size: "default",
        class: "px-4 py-2",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

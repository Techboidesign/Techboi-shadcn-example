import type { LucideIcon } from "lucide-react"
import { AlertCircle, Clock } from "lucide-react"

import { cn } from "@/lib/utils"

export type TransactionListItemProps = {
  icon: LucideIcon
  name: string
  subtitle: string
  amount: string
  amountAriaLabel: string
  subAmount?: string
  subAmountAriaLabel?: string
  status?: "completed" | "pending" | "failed"
}

const STATUS_LABEL: Record<NonNullable<TransactionListItemProps["status"]>, string> = {
  completed: "Completed",
  pending: "Pending",
  failed: "Failed",
}

/**
 * Wise-style row: circular icon, title + meta, optional status, amounts on the right.
 * Wrap the returned element in `<li>` when used inside `<ul>`.
 */
export function TransactionListItemLayout({
  icon: Icon,
  name,
  subtitle,
  amount,
  amountAriaLabel,
  subAmount,
  subAmountAriaLabel,
  status,
}: TransactionListItemProps) {
  return (
    <>
      <div
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted"
        aria-hidden
      >
        <Icon className="size-5 text-foreground" strokeWidth={2.25} />
      </div>
      <div className="min-w-0 flex-1 text-left">
        <p className="font-bold leading-tight text-foreground">{name}</p>
        <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{subtitle}</p>
        {status === "pending" ? (
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Clock className="size-3.5 shrink-0" aria-hidden />
            <span>
              <span className="sr-only">Status: </span>
              {STATUS_LABEL.pending}
            </span>
          </p>
        ) : status === "failed" ? (
          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-destructive">
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            <span>
              <span className="sr-only">Status: </span>
              {STATUS_LABEL.failed}
            </span>
          </p>
        ) : null}
      </div>
      <div className="flex shrink-0 flex-col items-end justify-center text-right">
        <p className="text-base font-bold text-foreground">
          <span aria-label={amountAriaLabel}>{amount}</span>
        </p>
        {subAmount ? (
          <p className="mt-0.5 text-sm font-normal text-muted-foreground">
            <span aria-label={subAmountAriaLabel ?? subAmount}>{subAmount}</span>
          </p>
        ) : null}
      </div>
    </>
  )
}

export function transactionRowButtonClassName(extra?: string) {
  return cn(
    "flex min-h-11 w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors duration-150 ease-out motion-reduce:transition-none sm:py-[18px]",
    "hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
    extra
  )
}

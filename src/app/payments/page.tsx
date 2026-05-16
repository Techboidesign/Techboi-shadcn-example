"use client"

import { MoreHorizontal, Pause, Pencil, Ban, CalendarClock } from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const SCHEDULED: {
  id: string
  name: string
  initials: string
  meta: string
  amount: string
  amountAriaLabel: string
}[] = [
  {
    id: "s1",
    name: "Rent — landlord",
    initials: "RL",
    meta: "Next on 1 Jun",
    amount: "850 EUR",
    amountAriaLabel: "850 euros",
  },
]

const RECURRING: {
  id: string
  name: string
  initials: string
  meta: string
  amount: string
  amountAriaLabel: string
  frequency: string
}[] = [
  {
    id: "r1",
    name: "Gym membership",
    initials: "GM",
    meta: "Next on 22 May",
    amount: "39.99 EUR",
    amountAriaLabel: "39 euros 99 cents",
    frequency: "Monthly",
  },
  {
    id: "r2",
    name: "Team lunch fund",
    initials: "TL",
    meta: "Next on 16 May",
    amount: "120 EUR",
    amountAriaLabel: "120 euros",
    frequency: "Weekly",
  },
]

function PaymentRow({
  name,
  initials,
  meta,
  amount,
  amountAriaLabel,
  frequency,
}: {
  name: string
  initials: string
  meta: string
  amount: string
  amountAriaLabel: string
  frequency?: string
}) {
  return (
    <li className="border-b border-border last:border-b-0 dark:border-border/60">
      <div className="flex min-h-11 items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-[18px]">
        <Avatar className="size-11 shrink-0">
          <AvatarFallback className="bg-muted text-sm font-semibold text-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-tight text-foreground">{name}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {meta}
            {frequency ? (
              <>
                {" "}
                <Badge variant="secondary" className="ml-1 align-middle">
                  {frequency}
                </Badge>
              </>
            ) : null}
          </p>
        </div>
        <p className="shrink-0 text-right text-base font-bold text-foreground">
          <span aria-label={amountAriaLabel}>{amount}</span>
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="shrink-0"
              aria-label={`Payment actions for ${name}`}
            >
              <MoreHorizontal className="size-5" aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <Pause className="size-4" aria-hidden />
              Pause
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pencil className="size-4" aria-hidden />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <Ban className="size-4" aria-hidden />
              Cancel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </li>
  )
}

function EmptyPayments({ message, cta }: { message: string; cta: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-14 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-muted" aria-hidden>
        <CalendarClock className="size-8 text-muted-foreground" />
      </div>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      <Button type="button" size="sm">
        {cta}
      </Button>
    </div>
  )
}

export default function PaymentsPage() {
  return (
    <PageColumn>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Outgoing</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Payments</h1>
        </div>
        <Button type="button" size="sm" className="shrink-0 self-start sm:self-auto">
          New payment
        </Button>
      </header>

      <Tabs defaultValue="scheduled" className="gap-4">
        <TabsList aria-label="Payment views">
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="recurring">Recurring</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>

        <TabsContent value="scheduled">
          {SCHEDULED.length === 0 ? (
            <EmptyPayments
              message="No scheduled payments. Create one to pay on a specific date."
              cta="Create scheduled payment"
            />
          ) : (
            <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
              {SCHEDULED.map((p) => (
                <PaymentRow key={p.id} {...p} />
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="recurring">
          {RECURRING.length === 0 ? (
            <EmptyPayments
              message="No recurring payments yet. Automate bills and subscriptions."
              cta="Create recurring payment"
            />
          ) : (
            <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
              {RECURRING.map((p) => (
                <PaymentRow key={p.id} {...p} frequency={p.frequency} />
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="past">
          <EmptyPayments
            message="No past payments in this view yet."
            cta="New payment"
          />
        </TabsContent>
      </Tabs>

      <p className="sr-only">
        Use arrow keys to move between Scheduled, Recurring, and Past tabs.
      </p>
    </PageColumn>
  )
}

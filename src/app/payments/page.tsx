import type { Metadata } from "next"
import Link from "next/link"
import { DashboardPageLayout } from "@/components/dashboard-page-layout"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeftRight, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Payments — Wise UI Dashboard",
  description: "Schedule and track transfers between balances and recipients.",
}

const UPCOMING = [
  { id: "u1", label: "Rent — Anna K.", date: "Due 5 May", amount: "850 EUR" },
  { id: "u2", label: "Subscription — Cloud tools", date: "Due 8 May", amount: "49 USD" },
]

const RECENT = [
  { id: "r1", label: "Marcus Lee", when: "Completed · 1 May", amount: "200 GBP" },
  { id: "r2", label: "Invoice #4402", when: "Completed · 30 Apr", amount: "1,240 EUR" },
]

/** Compact payment row: overrides Card default gap-6/py-6; equal min-height per row */
const paymentCardClass =
  "flex h-full min-h-[128px] flex-col gap-2 border-border bg-muted py-4 shadow-sm"

export default function PaymentsPage() {
  return (
    <DashboardPageLayout
      title="Payments"
      description="Send money, pay bills, and see what’s scheduled next."
      action={
        <Button size="sm" type="button">
          Send money
        </Button>
      }
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="size-5 text-muted-foreground" aria-hidden />
            <h2 className="text-lg font-semibold text-foreground">Upcoming</h2>
          </div>
          <ul className="flex flex-col gap-3">
            {UPCOMING.map((row) => (
              <li key={row.id} className="min-h-[128px]">
                <Card className={cn(paymentCardClass)}>
                  <CardHeader className="flex flex-row items-start justify-between space-y-0 px-6 pb-0">
                    <CardTitle className="pr-2 text-base font-medium leading-snug">
                      {row.label}
                    </CardTitle>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
                      {row.amount}
                    </span>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between gap-2 px-6 pt-0">
                    <p className="text-xs text-muted-foreground">{row.date}</p>
                    <Button variant="ghost" size="sm" type="button">
                      Edit
                    </Button>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="size-5 text-muted-foreground" aria-hidden />
            <h2 className="text-lg font-semibold text-foreground">Recent</h2>
          </div>
          <ul className="flex flex-col gap-3">
            {RECENT.map((row) => (
              <li key={row.id} className="min-h-[128px]">
                <Card className={cn(paymentCardClass)}>
                  <CardHeader className="flex flex-row items-start justify-between space-y-0 px-6 pb-0">
                    <CardTitle className="pr-2 text-base font-medium leading-snug">
                      {row.label}
                    </CardTitle>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
                      {row.amount}
                    </span>
                  </CardHeader>
                  <CardContent className="px-6 pt-0">
                    <p className="text-xs text-muted-foreground">{row.when}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Manage who you pay on{" "}
          <Link
            href="/recipients"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Recipients
          </Link>
          .
        </p>
      </section>
    </DashboardPageLayout>
  )
}

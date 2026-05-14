import type { Metadata } from "next"
import Link from "next/link"
import { DashboardPageLayout } from "@/components/dashboard-page-layout"
import { Button } from "@/components/ui/button"
import { ArrowUpCircle, PlusCircle, CalendarRange } from "lucide-react"

export const metadata: Metadata = {
  title: "Transactions — Wise UI Dashboard",
  description: "Full history of money in and out across your balances.",
}

const ROWS = [
  { id: "1", icon: ArrowUpCircle, name: "Hannah Johnson", subtitle: "Sent · 18 Apr", amount: "49 EUR", credit: false },
  { id: "2", icon: PlusCircle, name: "To EUR", subtitle: "Added · 18 Apr", amount: "+ 50 EUR", sub: "50.44 EUR", credit: true },
  { id: "3", icon: ArrowUpCircle, name: "Brandon Bolt", subtitle: "Sent · 2 Apr", amount: "110 EUR", credit: false },
  { id: "4", icon: ArrowUpCircle, name: "Coffee Labs Ltd", subtitle: "Sent · 28 Mar", amount: "12.50 EUR", credit: false },
  { id: "5", icon: PlusCircle, name: "From GBP", subtitle: "Converted · 27 Mar", amount: "+ 120 EUR", credit: true },
]

export default function TransactionsPage() {
  return (
    <DashboardPageLayout
      title="Transactions"
      description="Search and filter your activity. Export for accounting when you need it."
      action={
        <Button variant="outline" size="sm" type="button">
          Export
        </Button>
      }
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" type="button">
            All
          </Button>
          <Button variant="outline" size="sm" type="button">
            Incoming
          </Button>
          <Button variant="outline" size="sm" type="button">
            Outgoing
          </Button>
        </div>
        <Button variant="outline" size="sm" type="button" className="gap-2">
          <CalendarRange className="size-4" aria-hidden />
          Date range
        </Button>
      </div>

      <section aria-labelledby="tx-heading">
        <h2 id="tx-heading" className="sr-only">
          Transaction list
        </h2>
        <ul className="rounded-lg bg-card">
          {ROWS.map((tx) => (
            <li
              key={tx.id}
              className="flex items-center gap-4 border-b border-border px-4 py-3 last:border-b-0"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                <tx.icon className="size-5 text-muted-foreground" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">{tx.name}</p>
                <p className="text-sm text-muted-foreground">{tx.subtitle}</p>
                {tx.sub ? (
                  <p className="text-xs text-muted-foreground">{tx.sub}</p>
                ) : null}
              </div>
              <p
                className={`shrink-0 text-right text-sm font-semibold tabular-nums ${tx.credit ? "text-primary" : "text-foreground"}`}
              >
                {tx.amount}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Totals and statements live here in a full product.{" "}
          <Link
            href="/"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to Home
          </Link>
        </p>
      </section>
    </DashboardPageLayout>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { DashboardPageLayout } from "@/components/dashboard-page-layout"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Insights — Wise UI Dashboard",
  description: "High-level view of cash flow and balances.",
}

const METRICS = [
  { id: "m1", label: "Money in (30d)", value: "3,420 EUR", hint: "+12% vs prior month" },
  { id: "m2", label: "Money out (30d)", value: "2,891 EUR", hint: "Across all balances" },
  { id: "m3", label: "Largest category", value: "Transfers", hint: "People & businesses" },
  { id: "m4", label: "Fees saved vs banks*", value: "~ 184 EUR", hint: "Illustrative" },
]

const BARS = [
  { id: "b1", label: "Transfers", pct: 72 },
  { id: "b2", label: "Living costs", pct: 45 },
  { id: "b3", label: "Subscriptions", pct: 28 },
]

export default function InsightsPage() {
  return (
    <DashboardPageLayout
      title="Insights"
      description="A snapshot of how money moved — deeper analytics would plug in here."
    >
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <Card key={m.id} className="border-border bg-muted">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {m.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p className="text-2xl font-bold tabular-nums tracking-tight text-foreground">
                {m.value}
              </p>
              <p className="text-xs text-muted-foreground">{m.hint}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Spending mix</h2>
        <Card className="border-border bg-muted">
          <CardContent className="space-y-5 pt-6">
            {BARS.map((row) => (
              <div key={row.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{row.label}</span>
                  <span className="tabular-nums text-muted-foreground">{row.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-primary transition-[width]"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <p className="text-xs text-muted-foreground">
          * Illustrative placeholders for a learning template — not financial advice.
        </p>
      </section>

      <section className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Review line items on{" "}
          <Link
            href="/transactions"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Transactions
          </Link>
          {" · "}
          <Link
            href="/"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Home
          </Link>
        </p>
      </section>
    </DashboardPageLayout>
  )
}

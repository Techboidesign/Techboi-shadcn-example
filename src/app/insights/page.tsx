"use client"

import { useId, useState } from "react"
import { TrendingDown, TrendingUp } from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const RANGE_OPTIONS = ["This month", "Last month", "Custom"] as const

/** Normalised spending heights (0–100) for a simple line chart in viewBox units. */
const SPENDING_SERIES = [32, 48, 40, 62, 55, 70, 44, 58, 52, 68, 60, 74]

const CATEGORIES: { name: string; pct: number; label: string; labelAria: string }[] = [
  { name: "Groceries", pct: 38, label: "420 EUR", labelAria: "420 euros" },
  { name: "Transfers", pct: 28, label: "310 EUR", labelAria: "310 euros" },
  { name: "Shopping", pct: 18, label: "200 EUR", labelAria: "200 euros" },
  { name: "Travel", pct: 16, label: "176 EUR", labelAria: "176 euros" },
]

const CURRENCY_FLOW = [
  { code: "EUR", spent: "1,240 EUR", spentAria: "1240 euros", received: "2,080 EUR", receivedAria: "2080 euros" },
  { code: "GBP", spent: "180 GBP", spentAria: "180 pounds", received: "420 GBP", receivedAria: "420 pounds" },
] as const

function SpendingLineChart() {
  const w = 100
  const h = 36
  const pad = 4
  const pts = SPENDING_SERIES.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / Math.max(1, SPENDING_SERIES.length - 1)
    const y = h - pad - (v / 100) * (h - pad * 2)
    return `${x},${y}`
  }).join(" ")
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-32 w-full text-primary"
      preserveAspectRatio="none"
      aria-hidden
    >
      <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} className="stroke-border" strokeWidth="0.5" />
      <line x1={pad} y1={pad} x2={w - pad} y2={pad} className="stroke-border/60" strokeWidth="0.35" />
      <polyline
        fill="none"
        className="stroke-current"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={pts}
      />
    </svg>
  )
}

function CategoryBars() {
  return (
    <ul className="space-y-4" aria-label="Spending by category">
      {CATEGORIES.map((c) => (
        <li key={c.name}>
          <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
            <span className="font-medium text-foreground">{c.name}</span>
            <span className="text-muted-foreground" aria-label={c.labelAria}>
              {c.label}
            </span>
          </div>
          <svg
            viewBox="0 0 100 6"
            className="h-2 w-full overflow-hidden rounded-full text-primary"
            preserveAspectRatio="none"
            aria-hidden
          >
            <rect width="100" height="6" className="fill-muted" rx="3" />
            <rect width={c.pct} height="6" className="fill-current" rx="3" />
          </svg>
        </li>
      ))}
    </ul>
  )
}

export default function InsightsPage() {
  const baseId = useId()
  const [range, setRange] = useState<(typeof RANGE_OPTIONS)[number]>("This month")

  return (
    <PageColumn>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Your money in context</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Insights</h1>
        </div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-labelledby={`${baseId}-range-label`}
        >
          <span id={`${baseId}-range-label`} className="sr-only">
            Date range
          </span>
          {RANGE_OPTIONS.map((opt) => (
            <Button
              key={opt}
              type="button"
              size="xs"
              variant={range === opt ? "default" : "secondary"}
              className="rounded-full"
              aria-pressed={range === opt}
              onClick={() => setRange(opt)}
            >
              {opt}
            </Button>
          ))}
        </div>
      </header>

      <section aria-labelledby={`${baseId}-summary`} className="space-y-3">
        <h2 id={`${baseId}-summary`} className="sr-only">
          Summary metrics
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="bg-muted/50">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total spent</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-0">
              <p className="text-2xl font-bold tracking-tight">
                <span aria-label="1106 euros">1,106 EUR</span>
              </p>
              <p className="flex items-center gap-1 text-xs font-medium text-destructive">
                <TrendingDown className="size-3.5" aria-hidden />
                <span>Down 6% vs last month</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total received</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-0">
              <p className="text-2xl font-bold tracking-tight">
                <span aria-label="2500 euros">2,500 EUR</span>
              </p>
              <p className="flex items-center gap-1 text-xs font-medium text-foreground">
                <TrendingUp className="size-3.5 text-primary" aria-hidden />
                <span>Up 12% vs last month</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average daily spend</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-0">
              <p className="text-2xl font-bold tracking-tight">
                <span aria-label="37 euros">37 EUR</span>
              </p>
              <p className="flex items-center gap-1 text-xs font-medium text-destructive">
                <TrendingDown className="size-3.5" aria-hidden />
                <span>Down 3 EUR vs last month</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardHeader className="pb-1">
              <CardTitle className="text-sm font-medium text-muted-foreground">Top category</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pt-0">
              <p className="text-2xl font-bold tracking-tight">Groceries</p>
              <p className="text-xs text-muted-foreground">
                <span aria-label="420 euros">420 EUR</span> this period
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby={`${baseId}-chart-title`} className="space-y-2">
        <h2 id={`${baseId}-chart-title`} className="text-xl font-bold tracking-tight">
          Spending over time
        </h2>
        <p className="text-sm text-muted-foreground">Daily spend in {range.toLowerCase()}.</p>
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <SpendingLineChart />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground" aria-hidden>
              <span>Week 1</span>
              <span>Week 4</span>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
        <section aria-labelledby={`${baseId}-cat`} className="space-y-3">
          <h2 id={`${baseId}-cat`} className="text-xl font-bold tracking-tight">
            Category breakdown
          </h2>
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <CategoryBars />
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby={`${baseId}-ccy`} className="space-y-3">
          <h2 id={`${baseId}-ccy`} className="text-xl font-bold tracking-tight">
            By currency
          </h2>
          <ul className="flex flex-col gap-3" role="list" aria-label="Inflow and outflow by currency">
            {CURRENCY_FLOW.map((c) => (
              <li key={c.code}>
                <Card className="bg-muted/50">
                  <CardHeader className="pb-0">
                    <CardTitle className="text-base font-medium">{c.code}</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-2 pb-4 pt-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Out</span>
                      <span className="font-semibold text-foreground" aria-label={c.spentAria}>
                        {c.spent}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">In</span>
                      <span className="font-semibold text-foreground" aria-label={c.receivedAria}>
                        {c.received}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageColumn>
  )
}

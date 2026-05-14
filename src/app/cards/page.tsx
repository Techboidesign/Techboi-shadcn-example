import Link from "next/link"
import type { Metadata } from "next"
import { DashboardPageLayout } from "@/components/dashboard-page-layout"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard } from "lucide-react"

export const metadata: Metadata = {
  title: "Cards — Wise UI Dashboard",
  description: "Manage your Wise cards across currencies.",
}

/** Mirrors home dashboard patterns: tokens via semantic classes, max width 976px, Wise card surfaces */
const WALLET_CARDS = [
  {
    id: "eur-digital",
    title: "Digital card",
    currency: "EUR",
    last4: "4242",
    status: "Active",
    holder: "Carolina Fernandes",
  },
  {
    id: "gbp-physical",
    title: "Physical card",
    currency: "GBP",
    last4: "8912",
    status: "Active",
    holder: "Carolina Fernandes",
  },
  {
    id: "usd-digital",
    title: "Digital card",
    currency: "USD",
    last4: "3014",
    status: "Frozen",
    holder: "Carolina Fernandes",
  },
]

export default function CardsPage() {
  return (
    <DashboardPageLayout
      title="Cards"
      description="View and manage your cards. Order a new card or freeze one instantly."
      action={
        <Button size="sm" type="button">
          Order a card
        </Button>
      }
    >
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WALLET_CARDS.map((card) => (
          <Card key={card.id} className="border-border bg-muted">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-full bg-card shadow-sm">
                  <CreditCard className="size-4 text-muted-foreground" />
                </span>
                <div>
                  <CardTitle className="text-base font-medium">{card.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">{card.currency}</p>
                </div>
              </div>
              <span
                className={
                  card.status === "Active"
                    ? "rounded-full bg-brand-subtle px-2 py-0.5 text-xs font-semibold text-brand-subtle-foreground"
                    : "rounded-full border border-border bg-background px-2 py-0.5 text-xs font-semibold text-muted-foreground"
                }
              >
                {card.status}
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs text-muted-foreground">Ending in</span>
                <span className="font-mono text-sm font-medium tabular-nums">
                  ···· {card.last4}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{card.holder}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button variant="outline" size="sm" type="button">
                  Details
                </Button>
                {card.status === "Active" ? (
                  <Button variant="ghost" size="sm" type="button" className="text-muted-foreground">
                    Freeze
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" type="button" className="text-primary">
                    Unfreeze
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Need help with cards?{" "}
          <Link
            href="/"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Go to Home
          </Link>{" "}
          for balances and recent activity.
        </p>
      </section>
    </DashboardPageLayout>
  )
}

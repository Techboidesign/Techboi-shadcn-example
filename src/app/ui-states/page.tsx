"use client"

import { useState } from "react"
import {
  AlertCircle,
  Inbox,
  Loader2,
  CreditCard,
  ArrowUp,
} from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import {
  TransactionListItemLayout,
  transactionRowButtonClassName,
} from "@/components/dashboard/transaction-list-item"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * Design QA: hover, focus-visible, disabled, loading, empty, and error patterns in one place.
 * There is no Storybook in this repo; use this route for manual checks (keyboard + 320px width).
 */
export default function UiStatesPage() {
  const [loading, setLoading] = useState(false)
  const [banner, setBanner] = useState(false)
  const [sw, setSw] = useState(true)

  return (
    <PageColumn>
      <header className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">Design QA</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Component states</h1>
        <p className="max-w-prose text-sm text-muted-foreground">
          Use this page to verify focus rings, disabled opacity, loading spinners, empty layouts,
          and error banners. Toggle reduced motion in your OS and confirm skeletons stay static.
        </p>
      </header>

      <section className="space-y-3" aria-labelledby="states-buttons">
        <h2 id="states-buttons" className="text-xl font-bold tracking-tight">
          Buttons
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm">
            Primary
          </Button>
          <Button type="button" size="sm" variant="secondary">
            Secondary
          </Button>
          <Button type="button" size="sm" variant="secondary" disabled aria-disabled>
            Disabled
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={loading}
            aria-busy={loading}
            aria-disabled={loading}
            className="min-w-28"
            onClick={() => {
              setLoading(true)
              window.setTimeout(() => setLoading(false), 1600)
            }}
          >
            {loading ? (
              <>
                <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden />
                <span className="sr-only">Loading</span>
                <span aria-hidden>Saving</span>
              </>
            ) : (
              "Loading demo"
            )}
          </Button>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="states-switch">
        <h2 id="states-switch" className="text-xl font-bold tracking-tight">
          Switch
        </h2>
        <div className="flex items-center gap-3">
          <Label htmlFor="ui-states-switch">Demo toggle</Label>
          <Switch id="ui-states-switch" checked={sw} onCheckedChange={setSw} />
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="states-tabs">
        <h2 id="states-tabs" className="text-xl font-bold tracking-tight">
          Tabs
        </h2>
        <Tabs defaultValue="a">
          <TabsList aria-label="Example tabs">
            <TabsTrigger value="a">Alpha</TabsTrigger>
            <TabsTrigger value="b">Bravo</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Alpha panel</TabsContent>
          <TabsContent value="b">Bravo panel</TabsContent>
        </Tabs>
      </section>

      <section className="space-y-3" aria-labelledby="states-skeleton">
        <h2 id="states-skeleton" className="text-xl font-bold tracking-tight">
          Skeleton list
        </h2>
        <ul className="overflow-hidden rounded-xl border border-border bg-card px-0 dark:bg-transparent">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-4 border-b border-border px-3 py-4 last:border-b-0">
              <Skeleton className="size-11 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
              <Skeleton className="h-5 w-16 shrink-0" />
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="states-tx">
        <h2 id="states-tx" className="text-xl font-bold tracking-tight">
          Transaction row
        </h2>
        <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
          <li className="border-b border-border last:border-b-0">
            <button type="button" className={transactionRowButtonClassName()}>
              <TransactionListItemLayout
                icon={ArrowUp}
                name="Sample payee"
                subtitle="Sent · Today"
                amount="10 EUR"
                amountAriaLabel="10 euros"
                status="pending"
              />
            </button>
          </li>
          <li>
            <button type="button" className={transactionRowButtonClassName()}>
              <TransactionListItemLayout
                icon={CreditCard}
                name="Failed card payment"
                subtitle="Card · Yesterday"
                amount="5 EUR"
                amountAriaLabel="5 euros"
                status="failed"
              />
            </button>
          </li>
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="states-empty">
        <h2 id="states-empty" className="text-xl font-bold tracking-tight">
          Empty state
        </h2>
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 py-12">
          <Inbox className="size-10 text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">Nothing here yet.</p>
          <Button type="button" size="sm" variant="secondary">
            Add item
          </Button>
        </div>
      </section>

      <section className="space-y-3" aria-labelledby="states-error">
        <h2 id="states-error" className="text-xl font-bold tracking-tight">
          Error banner
        </h2>
        <Button type="button" size="sm" variant="secondary" onClick={() => setBanner((b) => !b)}>
          {banner ? "Hide sample error" : "Show sample error"}
        </Button>
        {banner ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Something went wrong</p>
              <p className="mt-1 text-destructive/90">This is a static example for QA.</p>
              <Button type="button" size="sm" variant="secondary" className="mt-3" onClick={() => setBanner(false)}>
                Retry
              </Button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="space-y-3" aria-labelledby="states-input">
        <h2 id="states-input" className="text-xl font-bold tracking-tight">
          Input + label
        </h2>
        <div className="max-w-sm space-y-2">
          <Label htmlFor="ui-states-field">Label</Label>
          <Input id="ui-states-field" placeholder="Type here" />
        </div>
      </section>
    </PageColumn>
  )
}

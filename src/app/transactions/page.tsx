"use client"

import { useId, useMemo, useState } from "react"
import {
  ArrowUp,
  Plus,
  Inbox,
  ArrowLeftRight,
} from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import {
  TransactionListItemLayout,
  transactionRowButtonClassName,
} from "@/components/dashboard/transaction-list-item"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

type Tx = {
  id: string
  icon: typeof ArrowUp
  name: string
  subtitle: string
  amount: string
  amountAriaLabel: string
  subAmount?: string
  subAmountAriaLabel?: string
  status?: "completed" | "pending" | "failed"
  dateKey: string
  groupLabel: string
  currency: "EUR" | "GBP" | "USD"
  direction: "sent" | "received" | "converted"
}

const ALL: Tx[] = [
  {
    id: "1",
    icon: ArrowUp,
    name: "Hannah Johnson",
    subtitle: "Sent · 18 Apr",
    amount: "49 EUR",
    amountAriaLabel: "49 euros",
    dateKey: "2025-04-18",
    groupLabel: "18 April 2025",
    currency: "EUR",
    direction: "sent",
    status: "completed",
  },
  {
    id: "2",
    icon: Plus,
    name: "To EUR",
    subtitle: "Added · 18 Apr",
    amount: "+ 50 EUR",
    amountAriaLabel: "plus 50 euros",
    subAmount: "50.44 EUR",
    subAmountAriaLabel: "50 euros 44 cents",
    dateKey: "2025-04-18",
    groupLabel: "18 April 2025",
    currency: "EUR",
    direction: "received",
    status: "completed",
  },
  {
    id: "3",
    icon: ArrowUp,
    name: "Brandon Bolt",
    subtitle: "Sent · 2 Apr",
    amount: "110 EUR",
    amountAriaLabel: "110 euros",
    dateKey: "2025-04-02",
    groupLabel: "2 April 2025",
    currency: "EUR",
    direction: "sent",
    status: "pending",
  },
  {
    id: "4",
    icon: ArrowLeftRight,
    name: "Currency conversion",
    subtitle: "Converted · 1 Apr",
    amount: "200 GBP",
    amountAriaLabel: "200 pounds sterling",
    dateKey: "2025-04-01",
    groupLabel: "1 April 2025",
    currency: "GBP",
    direction: "converted",
    status: "completed",
  },
  {
    id: "5",
    icon: ArrowUp,
    name: "Acme Corp",
    subtitle: "Sent · 28 Mar",
    amount: "25 USD",
    amountAriaLabel: "25 US dollars",
    dateKey: "2025-03-28",
    groupLabel: "28 March 2025",
    currency: "USD",
    direction: "sent",
    status: "failed",
  },
]

type ChipId = "sent" | "received" | "converted" | "pending" | "failed" | "eur" | "gbp"

export default function TransactionsPage() {
  const baseId = useId()
  const searchFieldId = `${baseId}-search`
  const [query, setQuery] = useState("")
  const [chips, setChips] = useState<ChipId[]>([])
  const [sheetTx, setSheetTx] = useState<Tx | null>(null)

  const filtered = useMemo(() => {
    let list = ALL
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.subtitle.toLowerCase().includes(q) ||
          t.amount.toLowerCase().includes(q)
      )
    }

    const dirChips = chips.filter((c): c is "sent" | "received" | "converted" =>
      c === "sent" || c === "received" || c === "converted"
    )
    if (dirChips.length > 0) {
      list = list.filter((t) => dirChips.includes(t.direction))
    }

    const statusChips = chips.filter((c): c is "pending" | "failed" =>
      c === "pending" || c === "failed"
    )
    if (statusChips.length > 0) {
      list = list.filter((t) => t.status && statusChips.includes(t.status))
    }

    const curChips = chips.filter((c): c is "eur" | "gbp" => c === "eur" || c === "gbp")
    if (curChips.length > 0) {
      const codes = curChips.map((c) => (c === "eur" ? "EUR" : "GBP"))
      list = list.filter((t) => codes.includes(t.currency))
    }

    return list
  }, [query, chips])

  const grouped = useMemo(() => {
    const map = new Map<string, { label: string; items: Tx[] }>()
    for (const t of filtered) {
      const g = map.get(t.dateKey) ?? { label: t.groupLabel, items: [] }
      g.items.push(t)
      map.set(t.dateKey, g)
    }
    return [...map.entries()].sort(([a], [b]) => (a < b ? 1 : -1))
  }, [filtered])

  function toggleChip(id: ChipId) {
    setChips((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function resetFilters() {
    setQuery("")
    setChips([])
  }

  const chipDef: { id: ChipId; label: string }[] = [
    { id: "sent", label: "Sent" },
    { id: "received", label: "Received" },
    { id: "converted", label: "Converted" },
    { id: "pending", label: "Pending" },
    { id: "failed", label: "Failed" },
    { id: "eur", label: "EUR" },
    { id: "gbp", label: "GBP" },
  ]

  return (
    <PageColumn>
      <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-medium text-muted-foreground">Activity</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Transactions</h1>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end lg:w-auto lg:max-w-xl">
          <div className="min-w-0 flex-1 sm:min-w-[12rem]">
            <Label htmlFor={searchFieldId} className="sr-only">
              Search transactions
            </Label>
            <Input
              id={searchFieldId}
              name="transaction-search"
              type="search"
              placeholder="Search by name or amount"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" variant="secondary" disabled aria-disabled>
              Date range
            </Button>
            <Button type="button" size="sm" variant="secondary" disabled aria-disabled>
              Currency
            </Button>
            <Button type="button" size="sm" variant="secondary" disabled aria-disabled>
              Type
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="-mx-1 flex min-h-11 gap-2 overflow-x-auto overflow-y-hidden px-1 pb-1 [-webkit-overflow-scrolling:touch]"
          role="toolbar"
          aria-label="Transaction filters"
        >
          {chipDef.map((c) => {
            const on = chips.includes(c.id)
            return (
              <Button
                key={c.id}
                type="button"
                size="xs"
                variant={on ? "default" : "secondary"}
                className="shrink-0 rounded-full"
                aria-pressed={on}
                onClick={() => toggleChip(c.id)}
              >
                {c.label}
              </Button>
            )
          })}
        </div>
        <Button type="button" size="sm" variant="secondary" className="shrink-0 self-start sm:self-auto">
          Export
        </Button>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic>
        {filtered.length} transactions match the current filters and search.
      </p>

      {grouped.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
          <div
            className="flex size-16 items-center justify-center rounded-full bg-muted"
            aria-hidden
          >
            <Inbox className="size-8 text-muted-foreground" />
          </div>
          <div className="max-w-sm space-y-1">
            <h2 className="text-lg font-bold text-foreground">No transactions found</h2>
            <p className="text-sm text-muted-foreground">
              Try clearing filters or search to see your full history.
            </p>
          </div>
          <Button type="button" size="sm" onClick={resetFilters}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([dateKey, group]) => (
            <section key={dateKey} aria-labelledby={`${baseId}-d-${dateKey}`}>
              <h2
                id={`${baseId}-d-${dateKey}`}
                className="sticky top-0 z-10 -mx-1 mb-2 bg-background/95 px-1 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur-sm"
              >
                {group.label}
              </h2>
              <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
                {group.items.map((tx) => (
                  <li
                    key={tx.id}
                    className="border-b border-border last:border-b-0 dark:border-border/60"
                  >
                    <button
                      type="button"
                      className={transactionRowButtonClassName()}
                      onClick={() => setSheetTx(tx)}
                    >
                      <TransactionListItemLayout
                        icon={tx.icon}
                        name={tx.name}
                        subtitle={tx.subtitle}
                        amount={tx.amount}
                        amountAriaLabel={tx.amountAriaLabel}
                        subAmount={tx.subAmount}
                        subAmountAriaLabel={tx.subAmountAriaLabel}
                        status={tx.status}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <Sheet open={sheetTx !== null} onOpenChange={(o) => !o && setSheetTx(null)}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          {sheetTx ? (
            <>
              <SheetHeader>
                <SheetTitle>{sheetTx.name}</SheetTitle>
                <SheetDescription>{sheetTx.subtitle}</SheetDescription>
              </SheetHeader>
              <dl className="grid gap-3 px-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Amount</dt>
                  <dd className="font-semibold text-foreground">
                    <span aria-label={sheetTx.amountAriaLabel}>{sheetTx.amount}</span>
                  </dd>
                </div>
                {sheetTx.status ? (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd className="font-medium capitalize text-foreground">{sheetTx.status}</dd>
                  </div>
                ) : null}
              </dl>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </PageColumn>
  )
}

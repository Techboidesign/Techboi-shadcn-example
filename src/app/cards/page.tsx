"use client"

import { useId, useState } from "react"
import { CreditCard, Snowflake, Settings, Eye, ArrowUp, ShoppingBag } from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import {
  TransactionListItemLayout,
  transactionRowButtonClassName,
} from "@/components/dashboard/transaction-list-item"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const USER_CARDS = [
  {
    id: "v1",
    kind: "Virtual debit" as const,
    last4: "4821",
    expiry: "09 / 28",
    holder: "Carolina Fernandes",
  },
  {
    id: "p1",
    kind: "Physical debit" as const,
    last4: "9034",
    expiry: "02 / 27",
    holder: "Carolina Fernandes",
  },
] as const

const CARD_TX = [
  {
    id: "c1",
    icon: ShoppingBag,
    name: "Nike Online",
    subtitle: "Card · 18 Apr",
    amount: "89.99 EUR",
    amountAriaLabel: "89 euros 99 cents",
  },
  {
    id: "c2",
    icon: ArrowUp,
    name: "ATM withdrawal",
    subtitle: "Card · 12 Apr",
    amount: "40 EUR",
    amountAriaLabel: "40 euros",
  },
] as const

function DebitCardFace({
  last4,
  expiry,
  holder,
  kind,
  className,
}: {
  last4: string
  expiry: string
  holder: string
  kind: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-[1.586/1] w-full max-w-sm flex-col justify-between overflow-hidden rounded-2xl bg-primary/90 p-5 text-primary-foreground shadow-xs ring-1 ring-border transition-[color,background-color,box-shadow] duration-150 ease-out motion-reduce:transition-none",
        "group-data-[state=active]:bg-primary group-data-[state=active]:ring-2 group-data-[state=active]:ring-ring group-data-[state=active]:ring-offset-2 group-data-[state=active]:ring-offset-background",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide opacity-90">{kind}</p>
        <CreditCard className="size-6 shrink-0 opacity-90" aria-hidden />
      </div>
      <div>
        <p className="font-mono text-lg font-semibold tracking-widest">···· {last4}</p>
        <p className="mt-2 text-xs opacity-90">Expires {expiry}</p>
        <p className="mt-1 text-sm font-medium">{holder}</p>
      </div>
    </div>
  )
}

export default function CardsPage() {
  const baseId = useId()
  const [activeId, setActiveId] = useState<string>(USER_CARDS[0].id)
  const [frozen, setFrozen] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [spendLimit, setSpendLimit] = useState(true)
  const [onlinePay, setOnlinePay] = useState(true)
  const [contactless, setContactless] = useState(true)
  const [atm, setAtm] = useState(false)

  const active = USER_CARDS.find((c) => c.id === activeId) ?? USER_CARDS[0]

  return (
    <PageColumn>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Debit cards</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Cards</h1>
          <p className="mt-1 max-w-prose text-sm text-muted-foreground">
            Manage physical and virtual cards, limits, and how you pay in stores and online.
          </p>
        </div>
        <Button type="button" size="sm" className="shrink-0 self-start sm:self-auto">
          Order new card
        </Button>
      </header>

      <section aria-labelledby={`${baseId}-hero-heading`} className="space-y-4">
        <h2 id={`${baseId}-hero-heading`} className="sr-only">
          Your cards
        </h2>
        <Tabs value={activeId} onValueChange={setActiveId} className="gap-4">
          <TabsList
            aria-label="Select a card"
            className="h-auto w-full max-w-full flex-wrap justify-start gap-4 rounded-none bg-transparent p-0"
          >
            {USER_CARDS.map((card) => (
              <TabsTrigger
                key={card.id}
                value={card.id}
                className="group h-auto min-h-0 min-w-0 flex-1 rounded-2xl border-0 bg-transparent p-0 shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none sm:flex-none sm:basis-[min(100%,20rem)]"
              >
                <DebitCardFace
                  last4={card.last4}
                  expiry={card.expiry}
                  holder={card.holder}
                  kind={card.kind}
                />
              </TabsTrigger>
            ))}
          </TabsList>

          {USER_CARDS.map((card) => (
            <TabsContent key={card.id} value={card.id} className="mt-0">
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  aria-pressed={frozen}
                  onClick={() => setFrozen((f) => !f)}
                >
                  <Snowflake className="size-4" aria-hidden />
                  {frozen ? "Unfreeze" : "Freeze"}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => setDetailsOpen(true)}
                >
                  <Eye className="size-4" aria-hidden />
                  View details
                </Button>
                <Button type="button" size="sm" variant="secondary">
                  <Settings className="size-4" aria-hidden />
                  Settings
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section aria-labelledby={`${baseId}-settings-heading`} className="space-y-3">
        <h2 id={`${baseId}-settings-heading`} className="text-xl font-bold tracking-tight">
          Card settings
        </h2>
        <ul className="overflow-hidden rounded-xl border border-border bg-card px-0 dark:bg-transparent">
          <li className="flex min-h-11 items-center justify-between gap-4 px-4 py-4">
            <div className="min-w-0">
              <Label htmlFor={`${baseId}-limit`} className="text-base font-bold text-foreground">
                Spending limits
              </Label>
              <p className="text-sm text-muted-foreground">Cap daily card spend</p>
            </div>
            <Switch
              id={`${baseId}-limit`}
              checked={spendLimit}
              onCheckedChange={setSpendLimit}
              aria-label="Spending limits enabled"
            />
          </li>
          <Separator />
          <li className="flex min-h-11 items-center justify-between gap-4 px-4 py-4">
            <div className="min-w-0">
              <Label htmlFor={`${baseId}-online`} className="text-base font-bold text-foreground">
                Online payments
              </Label>
              <p className="text-sm text-muted-foreground">Pay on websites and in apps</p>
            </div>
            <Switch
              id={`${baseId}-online`}
              checked={onlinePay}
              onCheckedChange={setOnlinePay}
              aria-label="Online payments enabled"
            />
          </li>
          <Separator />
          <li className="flex min-h-11 items-center justify-between gap-4 px-4 py-4">
            <div className="min-w-0">
              <Label
                htmlFor={`${baseId}-contactless`}
                className="text-base font-bold text-foreground"
              >
                Contactless
              </Label>
              <p className="text-sm text-muted-foreground">Tap to pay in stores</p>
            </div>
            <Switch
              id={`${baseId}-contactless`}
              checked={contactless}
              onCheckedChange={setContactless}
              aria-label="Contactless payments enabled"
            />
          </li>
          <Separator />
          <li className="flex min-h-11 items-center justify-between gap-4 px-4 py-4">
            <div className="min-w-0">
              <Label htmlFor={`${baseId}-atm`} className="text-base font-bold text-foreground">
                ATM withdrawals
              </Label>
              <p className="text-sm text-muted-foreground">Cash withdrawals with this card</p>
            </div>
            <Switch
              id={`${baseId}-atm`}
              checked={atm}
              onCheckedChange={setAtm}
              aria-label="ATM withdrawals enabled"
            />
          </li>
        </ul>
      </section>

      <section aria-labelledby={`${baseId}-tx-heading`} className="space-y-3">
        <h2 id={`${baseId}-tx-heading`} className="text-xl font-bold tracking-tight text-foreground">
          Recent card transactions
        </h2>
        <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
          {CARD_TX.map((tx) => (
            <li key={tx.id} className="border-b border-border last:border-b-0 dark:border-border/60">
              <button type="button" className={transactionRowButtonClassName()}>
                <TransactionListItemLayout
                  icon={tx.icon}
                  name={tx.name}
                  subtitle={tx.subtitle}
                  amount={tx.amount}
                  amountAriaLabel={tx.amountAriaLabel}
                />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-md"
          aria-describedby={`${baseId}-sheet-desc`}
        >
          <SheetHeader>
            <SheetTitle>Card details</SheetTitle>
            <SheetDescription id={`${baseId}-sheet-desc`}>
              {active.kind} ending {active.last4}
            </SheetDescription>
          </SheetHeader>
          <dl className="grid gap-3 px-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Holder</dt>
              <dd className="font-medium text-foreground">{active.holder}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Expires</dt>
              <dd className="font-medium text-foreground">{active.expiry}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Status</dt>
              <dd className="font-medium text-foreground">{frozen ? "Frozen" : "Active"}</dd>
            </div>
          </dl>
        </SheetContent>
      </Sheet>
    </PageColumn>
  )
}

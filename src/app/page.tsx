"use client"

import Image from "next/image"
import Link from "next/link"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowUp, Plus, ChevronDown, Landmark } from "lucide-react"

/**
 * DESIGNER NOTE: Wise-style dashboard — layout and structure only.
 * This file is a Client Component so the balance row (Radix DropdownMenu + Button `asChild`)
 * hydrates correctly. All core sections use ShadCN components.
 *
 * Sections:
 * — Main column fills the shell (`SidebarInset` max 976px); horizontal padding `px-6`.
 * — Total balance + action buttons (Send, Add money, Request)
 * — Currency account cards (EUR, AUD, CAD, GBP) with flags in `/assets/flags/*.svg` (48×48).
 * — Transactions list: no list borders; See all + amounts use foreground; dark mode list has no panel bg (`dark:bg-transparent`).
 * — Footer (Provided by Wise Assets Europe); theme toggle is in the app sidebar.
 */

const CURRENCY_ACCOUNTS = [
  { code: "EUR", label: "EUR", accountId: "51568", balance: "1.00", flagSrc: "/assets/flags/europe.svg", flagAlt: "European Union" },
  { code: "AUD", label: "AUD", accountId: "30779", balance: "0.00", flagSrc: "/assets/flags/australia.svg", flagAlt: "Australia" },
  { code: "CAD", label: "CAD", accountId: "15376", balance: "0.00", flagSrc: "/assets/flags/canada.svg", flagAlt: "Canada" },
  { code: "GBP", label: "GBP", accountId: "13159", balance: "0.00", flagSrc: "/assets/flags/united-kingdom.svg", flagAlt: "United Kingdom" },
] as const

const RECENT_TRANSACTIONS = [
  { id: "1", icon: ArrowUp, name: "Hannah Johnson", subtitle: "Sent · 18 Apr", amount: "49 EUR" },
  { id: "2", icon: Plus, name: "To EUR", subtitle: "Added · 18 Apr", amount: "+ 50 EUR", subAmount: "50.44 EUR" },
  { id: "3", icon: ArrowUp, name: "Brandon Bolt", subtitle: "Sent · 2 Apr", amount: "110 EUR" },
]

export default function Home() {
  return (
    <div className="flex w-full flex-1 flex-col gap-8 px-6 pb-6 pt-0">
      {/* Total balance + actions */}
      <section className="space-y-4">
        <h2 className="text-sm font-medium text-muted-foreground">Total balance</h2>
        <p className="text-3xl font-bold tracking-tight">2.00 EUR</p>
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Send</Button>
          <Button type="button" size="sm" variant="secondary">
            Add money
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" size="sm" variant="secondary" className="gap-1">
                Request
                <ChevronDown className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Request from bank account</DropdownMenuItem>
              <DropdownMenuItem>Request from card</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      {/* Currency account cards — 12px gap; horizontal scroll to reach every card */}
      <section className="min-w-0 w-full">
        <div
          className="flex flex-nowrap gap-3 overflow-x-auto overflow-y-visible pb-2 scroll-smooth [-webkit-overflow-scrolling:touch]"
          role="list"
          aria-label="Currency accounts"
        >
          {CURRENCY_ACCOUNTS.map((account) => (
            <Card
              key={account.code}
              className="bg-muted/50 gap-0 py-0"
              role="listitem"
            >
              <CardHeader className="flex shrink-0 flex-row items-center justify-start space-y-0 px-4 pb-0 pt-4">
                <Image
                  src={account.flagSrc}
                  alt={account.flagAlt}
                  width={48}
                  height={48}
                  className="size-12 shrink-0"
                  unoptimized
                />
                <CardTitle className="text-base font-medium">{account.label}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-end gap-1 px-4 pb-4 pt-6">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Landmark
                    className="size-3.5 shrink-0 text-muted-foreground"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span aria-label={`Account number ${account.accountId}`}>
                    {"\u00B7\u00B7"} {account.accountId}
                  </span>
                </p>
                <p className="text-2xl font-bold leading-none tracking-tight">
                  {account.balance}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent transactions — Wise-style list: icon, title + meta, amounts right-aligned */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">Transactions</h2>
          <Link
            href="/transactions"
            className="shrink-0 text-sm font-semibold text-foreground underline underline-offset-4"
          >
            See all
          </Link>
        </div>
        <ul className="overflow-hidden rounded-xl bg-card px-0 dark:bg-transparent">
          {RECENT_TRANSACTIONS.map((tx) => (
            <li
              key={tx.id}
              className="flex items-center gap-4 py-4 sm:py-[18px]"
            >
              <div
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted"
                aria-hidden
              >
                <tx.icon className="size-5 text-foreground" strokeWidth={2.25} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight text-foreground">{tx.name}</p>
                <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{tx.subtitle}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end justify-center text-right">
                <p className="text-base font-bold text-foreground">{tx.amount}</p>
                {tx.subAmount ? (
                  <p className="mt-0.5 text-sm font-normal text-muted-foreground">{tx.subAmount}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="mt-auto w-full pt-4">
        <p className="text-xs text-muted-foreground">
          Provided by Wise Assets Europe
        </p>
      </footer>
    </div>
  )
}

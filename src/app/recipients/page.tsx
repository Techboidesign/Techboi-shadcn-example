"use client"

import { useId, useMemo, useState } from "react"
import { Pencil, Trash2, UserPlus, Users } from "lucide-react"

import { PageColumn } from "@/components/dashboard/page-column"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type Recipient = {
  id: string
  name: string
  initials: string
  bank: string
  type: "Personal" | "Business"
  currency: "EUR" | "GBP"
}

const RECIPIENTS: Recipient[] = [
  {
    id: "a",
    name: "Hannah Johnson",
    initials: "HJ",
    bank: "IBAN · DE89…4303",
    type: "Personal",
    currency: "EUR",
  },
  {
    id: "b",
    name: "Brandon Bolt",
    initials: "BB",
    bank: "IBAN · GB29…6013",
    type: "Personal",
    currency: "GBP",
  },
  {
    id: "c",
    name: "Acme Design Studio",
    initials: "AD",
    bank: "EUR balance",
    type: "Business",
    currency: "EUR",
  },
]

export default function RecipientsPage() {
  const searchId = useId()
  const [query, setQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<"all" | "Personal" | "Business">("all")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RECIPIENTS.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false
      if (!q) return true
      return r.name.toLowerCase().includes(q) || r.bank.toLowerCase().includes(q)
    })
  }, [query, typeFilter])

  const grouped = useMemo(() => {
    const map = new Map<string, Recipient[]>()
    for (const r of filtered) {
      const letter = r.name[0]?.toUpperCase() ?? "#"
      const list = map.get(letter) ?? []
      list.push(r)
      map.set(letter, list)
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  const noMatches =
    filtered.length === 0 && (query.trim().length > 0 || typeFilter !== "all")

  function resetView() {
    setQuery("")
    setTypeFilter("all")
  }

  return (
    <PageColumn>
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Saved people and businesses</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Recipients</h1>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end lg:w-auto lg:max-w-lg">
          <div className="min-w-0 flex-1">
            <Label htmlFor={searchId} className="sr-only">
              Search recipients
            </Label>
            <Input
              id={searchId}
              type="search"
              placeholder="Search recipients"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
          <Button type="button" size="sm" className="shrink-0">
            <UserPlus className="size-4" aria-hidden />
            Add recipient
          </Button>
        </div>
      </header>

      <div
        className="flex flex-wrap gap-2"
        role="toolbar"
        aria-label="Filter by recipient type"
      >
        {(
          [
            { id: "all" as const, label: "All" },
            { id: "Personal" as const, label: "Personal" },
            { id: "Business" as const, label: "Business" },
          ] as const
        ).map((opt) => (
          <Button
            key={opt.id}
            type="button"
            size="xs"
            variant={typeFilter === opt.id ? "default" : "secondary"}
            className="rounded-full"
            aria-pressed={typeFilter === opt.id}
            onClick={() => setTypeFilter(opt.id)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic>
        {filtered.length} recipients match your search and filters.
      </p>

      {filtered.length === 0 ? (
        noMatches ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted" aria-hidden>
              <Users className="size-8 text-muted-foreground" />
            </div>
            <div className="max-w-sm space-y-1">
              <h2 className="text-lg font-bold text-foreground">No recipients match</h2>
              <p className="text-sm text-muted-foreground">
                Try a different search or clear filters to see everyone again.
              </p>
            </div>
            <Button type="button" size="sm" variant="secondary" onClick={resetView}>
              Clear search and filters
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-muted" aria-hidden>
              <Users className="size-8 text-muted-foreground" />
            </div>
            <div className="max-w-sm space-y-1">
              <h2 className="text-lg font-bold text-foreground">No recipients yet</h2>
              <p className="text-sm text-muted-foreground">
                Add someone you pay often — they&apos;ll show up here for faster transfers.
              </p>
            </div>
            <Button type="button" size="sm">
              <UserPlus className="size-4" aria-hidden />
              Add recipient
            </Button>
          </div>
        )
      ) : (
        <div className="space-y-8">
          {grouped.map(([letter, list]) => (
            <section key={letter} aria-labelledby={`section-${letter}`}>
              <h2
                id={`section-${letter}`}
                className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                {letter}
              </h2>
              <ul className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {list.map((r) => (
                  <li key={r.id}>
                    <Card className="group bg-muted/50 transition-[box-shadow,background-color] duration-150 ease-out motion-reduce:transition-none hover:shadow-xs">
                      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar className="size-11 shrink-0">
                            <AvatarFallback className="bg-muted text-sm font-semibold text-foreground">
                              {r.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="truncate font-bold text-foreground">{r.name}</p>
                            <p className="text-xs text-muted-foreground">{r.type}</p>
                          </div>
                        </div>
                        <div
                          className={cn(
                            "flex shrink-0 gap-1",
                            "opacity-100 max-sm:opacity-100 sm:opacity-0 sm:transition-opacity sm:duration-150 sm:ease-out motion-reduce:sm:transition-none",
                            "sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                          )}
                        >
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Edit ${r.name}`}
                          >
                            <Pencil className="size-4" aria-hidden />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            className="text-destructive hover:text-destructive"
                            aria-label={`Delete ${r.name}`}
                          >
                            <Trash2 className="size-4" aria-hidden />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-3 pt-0">
                        <p className="text-sm text-muted-foreground">{r.bank}</p>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            {r.currency}
                          </span>
                          <Button type="button" size="sm" variant="secondary">
                            Send money
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </PageColumn>
  )
}

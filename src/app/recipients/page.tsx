import type { Metadata } from "next"
import Link from "next/link"
import { DashboardPageLayout } from "@/components/dashboard-page-layout"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export const metadata: Metadata = {
  title: "Recipients — Wise UI Dashboard",
  description: "People and businesses you send money to.",
}

const PEOPLE = [
  { id: "p1", name: "Hannah Johnson", detail: "United Kingdom · IBAN ending 9281", initials: "HJ" },
  { id: "p2", name: "Marcus Lee", detail: "Hong Kong · FPS", initials: "ML" },
  { id: "p3", name: "Studio Norte LDA", detail: "Portugal · IBAN ending 4410", initials: "SN" },
  { id: "p4", name: "Anna Kowalski", detail: "Poland · Local account", initials: "AK" },
]

export default function RecipientsPage() {
  return (
    <DashboardPageLayout
      title="Recipients"
      description="Save details once, send again with fewer taps."
      action={
        <Button size="sm" type="button">
          Add recipient
        </Button>
      }
    >
      <section className="grid gap-4 sm:grid-cols-2">
        {PEOPLE.map((person) => (
          <Card key={person.id} className="border-border bg-muted">
            <CardContent className="flex items-center gap-4 pt-6">
              <Avatar className="size-12 border border-border bg-card">
                <AvatarFallback className="bg-muted text-sm font-semibold text-muted-foreground">
                  {person.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="font-semibold text-foreground">{person.name}</p>
                <p className="text-xs text-muted-foreground">{person.detail}</p>
              </div>
              <Button size="sm" type="button">
                Send
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Ready to move money?{" "}
          <Link
            href="/payments"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Go to Payments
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

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

type DashboardPageLayoutProps = {
  children: React.ReactNode
  title: string
  description?: string
  /** Default: home */
  backHref?: string
  backLabel?: string
  action?: React.ReactNode
}

/**
 * Secondary routes: 976px cap, back link, title, optional CTA, Wise footer.
 * Matches Cards and keeps tokens / typography aligned with the home dashboard.
 */
export function DashboardPageLayout({
  children,
  title,
  description,
  backHref = "/",
  backLabel = "Home",
  action,
}: DashboardPageLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-[976px] flex-1 flex-col gap-8 p-6">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {backLabel}
          </Link>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            {description ? (
              <p className="max-w-xl text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {action ? <div className="shrink-0 sm:self-end">{action}</div> : null}
      </header>
      {children}
      <footer className="mt-auto pt-4">
        <p className="text-xs text-muted-foreground">
          Provided by Wise Assets Europe
        </p>
      </footer>
    </div>
  )
}

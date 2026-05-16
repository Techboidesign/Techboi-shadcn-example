"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const ROUTE_TITLES: Record<string, string> = {
  "/": "Home",
  "/cards": "Cards",
  "/transactions": "Transactions",
  "/payments": "Payments",
  "/recipients": "Recipients",
  "/insights": "Insights",
  "/ui-states": "Component states",
}

/**
 * Announces client navigations for assistive tech (complements document title updates).
 */
export function RouteAnnouncer() {
  const pathname = usePathname()
  const [message, setMessage] = useState(
    () => `Navigated to ${ROUTE_TITLES[pathname] ?? pathname}`
  )

  useEffect(() => {
    const title = ROUTE_TITLES[pathname] ?? pathname
    const id = requestAnimationFrame(() => {
      setMessage(`Navigated to ${title}`)
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return (
    <p className="sr-only" role="status" aria-live="polite" aria-atomic>
      {message}
    </p>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  CreditCard,
  List,
  ArrowLeftRight,
  Users,
  BarChart3,
  X,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { ThemeModeToggle } from "@/components/theme-mode-toggle"

/**
 * DESIGNER NOTE: Wise sidebar rail (see `/Downloads/WISE/Sidebar.svg`).
 * — Desktop: `pt-[64px]` then WISE row `h-14` matches AppHeader so WISE lines up with Earn + profile;
 *   nav starts immediately under that row so Home aligns with “Total balance” in the main column.
 * — SidebarTrigger is not shown here on desktop (see AppHeader for mobile / collapsed desktop).
 * — Theme toggle lives in `SidebarFooter` at the bottom of the rail (hug content width; desktop + mobile sheet).
 */
const NAV = [
  { href: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  { href: "/cards", label: "Cards", icon: CreditCard, match: (p: string) => p === "/cards" },
  {
    href: "/transactions",
    label: "Transactions",
    icon: List,
    match: (p: string) => p === "/transactions",
  },
  {
    href: "/payments",
    label: "Payments",
    icon: ArrowLeftRight,
    match: (p: string) => p === "/payments",
  },
  {
    href: "/recipients",
    label: "Recipients",
    icon: Users,
    match: (p: string) => p === "/recipients",
  },
  {
    href: "/insights",
    label: "Insights",
    icon: BarChart3,
    match: (p: string) => p === "/insights",
  },
] as const

export function AppSidebar() {
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()

  return (
    <Sidebar>
      <SidebarContent className="gap-0 items-start justify-start px-0 pb-4 pt-4 md:px-3 md:pt-[64px]">
        {isMobile ? (
          <div className="flex min-h-14 items-center justify-between px-4 pb-3 md:hidden">
            <span className="text-xl font-bold tracking-tight text-sidebar-primary">
              WISE
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="shrink-0 text-sidebar-foreground"
              aria-label="Close menu"
              onClick={() => setOpenMobile(false)}
            >
              <X className="size-5" strokeWidth={2} />
            </Button>
          </div>
        ) : null}
        {!isMobile ? (
          <div className="flex h-14 shrink-0 items-center px-1 md:px-0">
            <span className="text-xl font-bold leading-none tracking-tight text-sidebar-primary">
              WISE
            </span>
          </div>
        ) : null}
        <SidebarGroup className="p-0 px-3 pb-2 pt-2 md:px-0 md:pb-0 md:pt-0">
          <SidebarGroupContent>
            <nav aria-label="Primary navigation">
              <SidebarMenu className="gap-0.5">
              {NAV.map((item) => {
                const Icon = item.icon
                const isActive = item.match(pathname)
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3"
                        onClick={() => {
                          if (isMobile) setOpenMobile(false)
                        }}
                      >
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="mt-auto shrink-0 items-start gap-2 px-3 py-4 md:px-3">
        <ThemeModeToggle />
      </SidebarFooter>
    </Sidebar>
  )
}

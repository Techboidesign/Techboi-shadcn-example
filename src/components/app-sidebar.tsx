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
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

/**
 * DESIGNER NOTE: Wise-style app sidebar (left navigation)
 * — Flat list only: Home, Cards, Transactions, Payments, Recipients, Insights (no sub-navigation).
 * — To restyle: edit className on Sidebar, or override --sidebar-* in globals.css
 */
export function AppSidebar() {
  const pathname = usePathname()

  const nav = [
    { href: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
    {
      href: "/cards",
      label: "Cards",
      icon: CreditCard,
      match: (p: string) => p === "/cards",
    },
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

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={item.match(pathname)}>
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="size-4" />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

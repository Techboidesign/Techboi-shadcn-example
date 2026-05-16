"use client"

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * DESIGNER NOTE: Wise-style top header
 * — `pt-[64px]` + `h-14` row matches sidebar WISE row so brand, Earn, and profile share one band.
 * — SidebarTrigger: visible on mobile, or on desktop when the rail is collapsed (off-canvas); hidden when the rail is open on md+.
 */
export function AppHeader() {
  const { open, isMobile } = useSidebar()

  return (
    <header className="shrink-0 bg-background pt-[64px]">
      <div className="flex h-14 w-full items-center gap-4 px-6">
        <SidebarTrigger
          className={cn(
            "-ml-1 shrink-0",
            open && !isMobile && "md:hidden"
          )}
        />
        <div className="min-w-0 flex-1" aria-hidden />
        <div className="flex items-center gap-2">
          <Button size="sm">Earn €90</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex h-10 max-w-[min(100%,14rem)] items-center gap-2 rounded-full px-1.5 py-1">
                <Avatar className="size-8 shrink-0">
                  <AvatarImage src="" alt="Carolina Fernandes" />
                  <AvatarFallback className="bg-muted text-xs text-muted-foreground">
                    CF
                  </AvatarFallback>
                </Avatar>
                <span className="hidden min-w-0 truncate text-sm font-medium sm:inline">
                  Carolina Fernandes
                </span>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <span className="font-normal">Account</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

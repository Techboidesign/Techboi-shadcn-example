"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

/**
 * Client-only: Radix DropdownMenuTrigger + Button with `asChild` must hydrate on the client;
 * using them from a Server Component page caused a hydration mismatch.
 */
export function HomeBalanceActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm">Send</Button>
      <Button type="button" size="sm" variant="secondary">
        Add money
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" variant="outline" className="gap-1">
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
  )
}

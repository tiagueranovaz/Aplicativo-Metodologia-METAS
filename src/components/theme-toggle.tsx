"use client"

import * as React from "react"
import { Moon, Sun, Gem, Leaf, Flame, Sparkles } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Alternar tema</span>
            </Button>
        </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
           <div className="flex items-center justify-between w-full">
            <span>Claro</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
           <div className="flex items-center justify-between w-full">
            <span>Escuro</span>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
         <DropdownMenuItem onClick={() => setTheme("safira")}>
           <div className="flex items-center justify-between w-full">
            <span>Safira (Padrão)</span>
            <Sparkles className="h-4 w-4 text-blue-500" />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("rubi")}>
           <div className="flex items-center justify-between w-full">
            <span>Rubi</span>
            <Gem className="h-4 w-4 text-destructive" />
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("esmeralda")}>
           <div className="flex items-center justify-between w-full">
            <span>Esmeralda</span>
            <Leaf className="h-4 w-4 text-green-600" />
          </div>
        </DropdownMenuItem>
         <DropdownMenuItem onClick={() => setTheme("ambar")}>
           <div className="flex items-center justify-between w-full">
            <span>Âmbar</span>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setTheme("system")}>
          Sistema
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

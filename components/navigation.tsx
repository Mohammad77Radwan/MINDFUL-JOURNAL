"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { BookOpen, Home, Sparkles, Lock, Settings } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">Mindful Journal</span>
          </Link>

          <div className="flex items-center gap-2">
            <Button variant={pathname === "/" ? "secondary" : "ghost"} size="sm" asChild>
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Link>
            </Button>
            <Button variant={pathname === "/insights" ? "secondary" : "ghost"} size="sm" asChild>
              <Link href="/insights">
                <Sparkles className="w-4 h-4 mr-2" />
                Insights
              </Link>
            </Button>
            <Button variant={pathname === "/settings" ? "secondary" : "ghost"} size="sm" asChild>
              <Link href="/settings">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Link>
            </Button>
            <div className="ml-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="w-3 h-3" />
              <span>100% Private</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

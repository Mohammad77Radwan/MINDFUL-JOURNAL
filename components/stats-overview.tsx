"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import type { JournalStats } from "@/lib/types"
import { computeTotals, computeCurrentStreak, computeLongestStreak } from "@/lib/streak"
import { Card } from "@/components/ui/card"
import { Flame, BookOpen, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function StatsOverview() {
  const [stats, setStats] = useState<JournalStats>({
    totalEntries: 0,
    currentStreak: 0,
    longestStreak: 0,
    moodDistribution: { great: 0, good: 0, okay: 0, low: 0, difficult: 0 },
  })

  useEffect(() => {
  const entries = storage.getEntries();
  const totals = computeTotals(entries as any);
  const current = computeCurrentStreak(entries as any);
  const longest = computeLongestStreak(entries as any);

  setStats(prev => ({
    ...prev,
    totalEntries: totals.totalEntries,
    currentStreak: current,
    longestStreak: longest,
  }));
}, [])

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your Progress</h2>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <Flame className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Current Streak</p>
            <p className="text-2xl font-bold">{stats.currentStreak} days</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Keep writing daily to maintain your streak!</p>
      </Card>

      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-semibold">Total Entries</span>
          </div>
          <span className="text-2xl font-bold">{stats.totalEntries}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span className="font-semibold">Longest Streak</span>
          </div>
          <span className="text-2xl font-bold">{stats.longestStreak}</span>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">AI Insights</h3>
            <p className="text-sm text-muted-foreground">
              Get personalized summaries and insights from your journal entries
            </p>
          </div>
        </div>
        <Button className="w-full bg-transparent" variant="outline" asChild>
          <Link href="/insights">View Insights</Link>
        </Button>
      </Card>
    </div>
  )
}

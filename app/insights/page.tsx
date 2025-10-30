"use client"
import { checkAICapabilities } from "@/lib/chrome-ai";

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import { summarizeText } from "@/lib/chrome-ai"
import { generateWeeklyOverview, generateMonthlyOverview } from "@/lib/insights"
import type { JournalEntry, JournalStats } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, TrendingUp, Calendar, Loader2, RefreshCw } from "lucide-react"
import { MoodChart } from "@/components/mood-chart"
import { useToast } from "@/hooks/use-toast"
import { SkipToContent } from "@/components/skip-to-content"
import AIWarmupButton from "@/components/ai-warmup-button"

export default function InsightsPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [stats, setStats] = useState<JournalStats | null>(null)
  const [weeklySummary, setWeeklySummary] = useState<string>("")
  const [monthlySummary, setMonthlySummary] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const allEntries = storage.getEntries()
    setEntries(allEntries)
    setStats(storage.getStats())
  }, [])

  const generateWeeklySummary = async () => {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)

    const recentEntries = entries.filter((entry) => new Date(entry.createdAt) >= weekAgo)

    if (recentEntries.length === 0) {
      toast({
        title: "No recent entries",
        description: "Write some journal entries in the past week to generate insights",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    try {
      const summary = await generateWeeklyOverview(recentEntries as any)
      setWeeklySummary(summary)

      toast({
        title: "Weekly summary generated",
        description: "Your insights are ready",
      })
    } catch (error) {
      toast({
        title: "Couldn’t generate summary",
        description: (error instanceof Error ? error.message : String(error)),
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const generateMonthlySummary = async () => {
    const monthAgo = new Date()
    monthAgo.setDate(monthAgo.getDate() - 30)

    const recentEntries = entries.filter((entry) => new Date(entry.createdAt) >= monthAgo)

    if (recentEntries.length === 0) {
      toast({
        title: "No recent entries",
        description: "Write some journal entries in the past month to generate insights",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    try {
      const summary = await generateMonthlyOverview(recentEntries as any)
      setMonthlySummary(summary)

      toast({
        title: "Monthly summary generated",
        description: "Your insights are ready",
      })
    } catch (error) {
      toast({
        title: "Couldn’t generate summary",
        description: (error instanceof Error ? error.message : String(error)),
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  if (!stats || entries.length === 0) {
    return (
      <>
        <SkipToContent />
<AIWarmupButton />
        <main id="main-content" className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-8">AI Insights</h1>
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No Insights Yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start journaling to unlock AI-powered insights about your thoughts and emotions.
            </p>
          </Card>
        </main>
      </>
    )
  }

  return (
    <>
      <SkipToContent />
<AIWarmupButton />
      <main id="main-content" className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">AI Insights</h1>
          <p className="text-muted-foreground">Discover patterns and reflections from your journal entries</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-xl font-semibold">Weekly Summary</h2>
              </div>
              <Button
                size="sm"
                onClick={generateWeeklySummary}
                disabled={isGenerating}
                aria-label="Generate weekly summary using AI"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
                )}
                Generate
              </Button>
            </div>

            {weeklySummary ? (
              <div className="prose prose-sm max-w-none" role="region" aria-label="Weekly summary content">
                <p className="text-muted-foreground leading-relaxed">{weeklySummary}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click generate to create an AI summary of your past week's entries
              </p>
            )}
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" aria-hidden="true" />
                <h2 className="text-xl font-semibold">Monthly Overview</h2>
              </div>
              <Button
                size="sm"
                onClick={generateMonthlySummary}
                disabled={isGenerating}
                aria-label="Generate monthly overview using AI"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
                )}
                Generate
              </Button>
            </div>

            {monthlySummary ? (
              <div className="prose prose-sm max-w-none" role="region" aria-label="Monthly overview content">
                <p className="text-muted-foreground leading-relaxed">{monthlySummary}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click generate to create an AI summary of your past month's entries
              </p>
            )}
          </Card>
        </div>

        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6">Mood Trends</h2>
          <MoodChart stats={stats} />
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Your Journey</h2>
          <div className="grid md:grid-cols-3 gap-6" role="list">
            <div className="text-center" role="listitem">
              <div className="text-4xl font-bold text-primary mb-2" aria-label={`${stats.totalEntries} total entries`}>
                {stats.totalEntries}
              </div>
              <p className="text-sm text-muted-foreground">Total Entries</p>
            </div>
            <div className="text-center" role="listitem">
              <div
                className="text-4xl font-bold text-accent mb-2"
                aria-label={`${stats.currentStreak} day current streak`}
              >
                {stats.currentStreak}
              </div>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
            <div className="text-center" role="listitem">
              <div
                className="text-4xl font-bold text-primary mb-2"
                aria-label={`${stats.longestStreak} day longest streak`}
              >
                {stats.longestStreak}
              </div>
              <p className="text-sm text-muted-foreground">Longest Streak</p>
            </div>
          </div>
        </Card>

        <div className="mt-8 p-4 bg-muted/50 rounded-lg border border-border" role="note">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-medium mb-1">Privacy First</p>
              <p className="text-muted-foreground">
                All AI processing happens locally on your device using Chrome's Built-in AI. Your journal entries never
                leave your browser.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

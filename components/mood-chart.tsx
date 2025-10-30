"use client"

import type { JournalStats } from "@/lib/types"

interface MoodChartProps {
  stats: JournalStats
}

const moodColors = {
  great: "bg-green-500",
  good: "bg-blue-500",
  okay: "bg-yellow-500",
  low: "bg-orange-500",
  difficult: "bg-red-500",
}

const moodLabels = {
  great: "Great",
  good: "Good",
  okay: "Okay",
  low: "Low",
  difficult: "Difficult",
}

const moodEmojis = {
  great: "😊",
  good: "🙂",
  okay: "😐",
  low: "😔",
  difficult: "😢",
}

export function MoodChart({ stats }: MoodChartProps) {
  const total = Object.values(stats.moodDistribution).reduce((a, b) => a + b, 0)

  if (total === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No mood data yet. Start tracking your mood with each entry!</p>
      </div>
    )
  }

  const moodData = Object.entries(stats.moodDistribution)
    .filter(([_, count]) => count > 0)
    .map(([mood, count]) => ({
      mood: mood as keyof typeof moodColors,
      count,
      percentage: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count)

  return (
    <div className="space-y-6">
      {/* Bar chart */}
      <div className="space-y-3">
        {moodData.map(({ mood, count, percentage }) => (
          <div key={mood} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <span className="text-xl">{moodEmojis[mood]}</span>
                <span className="font-medium">{moodLabels[mood]}</span>
              </span>
              <span className="text-muted-foreground">
                {count} {count === 1 ? "entry" : "entries"} ({percentage.toFixed(0)}%)
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${moodColors[mood]} transition-all duration-500`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="pt-4 border-t">
        <p className="text-sm text-muted-foreground">
          Most common mood: <span className="font-medium text-foreground">{moodLabels[moodData[0].mood]}</span>
        </p>
      </div>
    </div>
  )
}

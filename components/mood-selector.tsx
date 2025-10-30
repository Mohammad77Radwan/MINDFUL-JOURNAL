"use client"

import type { Mood } from "@/lib/types"
import { cn } from "@/lib/utils"

interface MoodSelectorProps {
  value?: Mood
  onChange: (mood: Mood | undefined) => void
}

const moods: { value: Mood; emoji: string; label: string; color: string }[] = [
  {
    value: "great",
    emoji: "😊",
    label: "Great",
    color: "hover:bg-green-100 data-[selected=true]:bg-green-100 data-[selected=true]:border-green-400",
  },
  {
    value: "good",
    emoji: "🙂",
    label: "Good",
    color: "hover:bg-blue-100 data-[selected=true]:bg-blue-100 data-[selected=true]:border-blue-400",
  },
  {
    value: "okay",
    emoji: "😐",
    label: "Okay",
    color: "hover:bg-yellow-100 data-[selected=true]:bg-yellow-100 data-[selected=true]:border-yellow-400",
  },
  {
    value: "low",
    emoji: "😔",
    label: "Low",
    color: "hover:bg-orange-100 data-[selected=true]:bg-orange-100 data-[selected=true]:border-orange-400",
  },
  {
    value: "difficult",
    emoji: "😢",
    label: "Difficult",
    color: "hover:bg-red-100 data-[selected=true]:bg-red-100 data-[selected=true]:border-red-400",
  },
]

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select your current mood">
      {moods.map((mood) => (
        <button
          key={mood.value}
          type="button"
          onClick={() => onChange(value === mood.value ? undefined : mood.value)}
          data-selected={value === mood.value}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-border transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
            mood.color,
          )}
          role="radio"
          aria-checked={value === mood.value}
          aria-label={`${mood.label} mood`}
        >
          <span className="text-2xl" aria-hidden="true">
            {mood.emoji}
          </span>
          <span className="text-sm font-medium">{mood.label}</span>
        </button>
      ))}
    </div>
  )
}

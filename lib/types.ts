export type Mood = "great" | "good" | "okay" | "low" | "difficult"

export interface JournalEntry {
  id: string
  title: string
  content: string
  mood?: Mood
  createdAt: string
  updatedAt: string
  tags?: string[]
}

export interface JournalStats {
  totalEntries: number
  currentStreak: number
  longestStreak: number
  moodDistribution: Record<Mood, number>
}

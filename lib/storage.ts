import type { JournalEntry, JournalStats } from "./types"

const STORAGE_KEY = "mindful_journal_entries"
const STATS_KEY = "mindful_journal_stats"

export const storage = {
  // Get all entries
  getEntries: (): JournalEntry[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  },

  // Get single entry by ID
  getEntry: (id: string): JournalEntry | null => {
    const entries = storage.getEntries()
    return entries.find((entry) => entry.id === id) || null
  },

  // Save entry (create or update)
  saveEntry: (entry: JournalEntry): void => {
    const entries = storage.getEntries()
    const index = entries.findIndex((e) => e.id === entry.id)

    if (index >= 0) {
      entries[index] = entry
    } else {
      entries.unshift(entry)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  },

  // Delete entry
  deleteEntry: (id: string): void => {
    const entries = storage.getEntries()
    const filtered = entries.filter((entry) => entry.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  },

  // Get stats
  getStats: (): JournalStats => {
    if (typeof window === "undefined") {
      return {
        totalEntries: 0,
        currentStreak: 0,
        longestStreak: 0,
        moodDistribution: { great: 0, good: 0, okay: 0, low: 0, difficult: 0 },
      }
    }

    const data = localStorage.getItem(STATS_KEY)
    if (data) return JSON.parse(data)

    // Calculate stats from entries
    const entries = storage.getEntries()
    const stats: JournalStats = {
      totalEntries: entries.length,
      currentStreak: calculateStreak(entries),
      longestStreak: calculateLongestStreak(entries),
      moodDistribution: { great: 0, good: 0, okay: 0, low: 0, difficult: 0 },
    }

    entries.forEach((entry) => {
      if (entry.mood) {
        stats.moodDistribution[entry.mood]++
      }
    })

    localStorage.setItem(STATS_KEY, JSON.stringify(stats))
    return stats
  },

  exportData: (): string => {
    const entries = storage.getEntries()
    const stats = storage.getStats()
    const exportData = {
      version: "1.0",
      exportDate: new Date().toISOString(),
      entries,
      stats,
    }
    return JSON.stringify(exportData, null, 2)
  },

  importData: (jsonString: string): { success: boolean; message: string; entriesImported?: number } => {
    try {
      const data = JSON.parse(jsonString)

      if (!data.entries || !Array.isArray(data.entries)) {
        return { success: false, message: "Invalid data format: missing entries array" }
      }

      // Validate entry structure
      const validEntries = data.entries.filter(
        (entry: any) => entry.id && entry.title && entry.content && entry.createdAt,
      )

      if (validEntries.length === 0) {
        return { success: false, message: "No valid entries found in import data" }
      }

      // Merge with existing entries (avoid duplicates by ID)
      const existingEntries = storage.getEntries()
      const existingIds = new Set(existingEntries.map((e) => e.id))

      const newEntries = validEntries.filter((entry: JournalEntry) => !existingIds.has(entry.id))
      const allEntries = [...existingEntries, ...newEntries].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )

      localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries))

      // Recalculate stats
      localStorage.removeItem(STATS_KEY)
      storage.getStats()

      return {
        success: true,
        message: `Successfully imported ${newEntries.length} new entries`,
        entriesImported: newEntries.length,
      }
    } catch (error) {
      return {
        success: false,
        message: `Import failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      }
    }
  },

  clearAllData: (): void => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(STATS_KEY)
  },
}

function calculateStreak(entries: JournalEntry[]): number {
  if (entries.length === 0) return 0

  const sortedEntries = [...entries].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  let streak = 0
  const currentDate = new Date()
  currentDate.setHours(0, 0, 0, 0)

  for (const entry of sortedEntries) {
    const entryDate = new Date(entry.createdAt)
    entryDate.setHours(0, 0, 0, 0)

    const diffDays = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === streak) {
      streak++
    } else if (diffDays > streak) {
      break
    }
  }

  return streak
}

function calculateLongestStreak(entries: JournalEntry[]): number {
  if (entries.length === 0) return 0

  const sortedEntries = [...entries].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  let longestStreak = 1
  let currentStreak = 1

  for (let i = 1; i < sortedEntries.length; i++) {
    const prevDate = new Date(sortedEntries[i - 1].createdAt)
    const currDate = new Date(sortedEntries[i].createdAt)
    prevDate.setHours(0, 0, 0, 0)
    currDate.setHours(0, 0, 0, 0)

    const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 1) {
      currentStreak++
      longestStreak = Math.max(longestStreak, currentStreak)
    } else if (diffDays > 1) {
      currentStreak = 1
    }
  }

  return longestStreak
}

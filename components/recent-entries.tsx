"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import type { JournalEntry } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Calendar } from "lucide-react"
import Link from "next/link"

const moodIcons = {
  great: "😊",
  good: "🙂",
  okay: "😐",
  low: "😔",
  difficult: "😢",
}

export function RecentEntries() {
  const [entries, setEntries] = useState<JournalEntry[]>([])

  useEffect(() => {
    const allEntries = storage.getEntries()
    setEntries(allEntries.slice(0, 5))
  }, [])

  if (entries.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Your Journal</h2>
          <Button asChild>
            <Link href="/write">
              <Plus className="w-4 h-4 mr-2" />
              New Entry
            </Link>
          </Button>
        </div>

        <Card className="p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Start Your Journey</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Begin your mindful journaling practice. Your first entry is just a click away.
          </p>
          <Button size="lg" asChild>
            <Link href="/write">Write Your First Entry</Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Recent Entries</h2>
        <Button asChild>
          <Link href="/write">
            <Plus className="w-4 h-4 mr-2" />
            New Entry
          </Link>
        </Button>
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <Card key={entry.id} className="p-6 hover:shadow-md transition-shadow">
            <Link href={`/entry/${entry.id}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{entry.title || "Untitled Entry"}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(entry.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    {entry.mood && (
                      <span className="flex items-center gap-1">
                        <span>{moodIcons[entry.mood]}</span>
                        <span className="capitalize">{entry.mood}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground line-clamp-2">{entry.content}</p>
            </Link>
          </Card>
        ))}
      </div>

      {entries.length >= 5 && (
        <Button variant="outline" className="w-full bg-transparent" asChild>
          <Link href="/entries">View All Entries</Link>
        </Button>
      )}
    </div>
  )
}

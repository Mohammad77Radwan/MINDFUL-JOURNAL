"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { storage } from "@/lib/storage"
import type { JournalEntry, Mood } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import { MoodSelector } from "@/components/mood-selector"
import { AIWritingAssistant } from "@/components/ai-writing-assistant"

export default function EditEntryPage() {
  const router = useRouter()
  const params = useParams()
  const [entry, setEntry] = useState<JournalEntry | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [mood, setMood] = useState<Mood | undefined>()
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const id = params.id as string
    const foundEntry = storage.getEntry(id)
    if (foundEntry) {
      setEntry(foundEntry)
      setTitle(foundEntry.title)
      setContent(foundEntry.content)
      setMood(foundEntry.mood)
    }
  }, [params.id])

  const handleSave = () => {
    if (!entry || !content.trim()) return

    setIsSaving(true)

    const updatedEntry: JournalEntry = {
      ...entry,
      title: title.trim() || "Untitled Entry",
      content: content.trim(),
      mood,
      updatedAt: new Date().toISOString(),
    }

    storage.saveEntry(updatedEntry)

    setTimeout(() => {
      router.push(`/entry/${entry.id}`)
    }, 300)
  }

  if (!entry) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-muted-foreground">Entry not found</p>
        <Button asChild className="mt-4">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href={`/entry/${entry.id}`}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Entry
          </Link>
        </Button>
        <h1 className="text-4xl font-bold">Edit Entry</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Give your entry a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mood">How are you feeling?</Label>
              <MoodSelector value={mood} onChange={setMood} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Your thoughts</Label>
              <Textarea
                id="content"
                placeholder="Start writing..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[400px] text-base leading-relaxed resize-none"
              />
              <p className="text-xs text-muted-foreground">{content.length} characters</p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button onClick={handleSave} disabled={!content.trim() || isSaving} size="lg" className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href={`/entry/${entry.id}`}>Cancel</Link>
              </Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <AIWritingAssistant mood={mood} onInsertText={(text) => setContent(text)} currentText={content} />
          </div>
        </div>
      </div>
    </div>
  )
}

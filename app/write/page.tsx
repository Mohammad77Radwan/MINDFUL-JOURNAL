"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { SkipToContent } from "@/components/skip-to-content"

export default function WritePage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [mood, setMood] = useState<Mood | undefined>()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    if (!content.trim()) return

    setIsSaving(true)

    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      title: title.trim() || "Untitled Entry",
      content: content.trim(),
      mood,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    storage.saveEntry(entry)

    setTimeout(() => {
      router.push("/")
    }, 300)
  }

  return (
    <>
      <SkipToContent />
      <main id="main-content" className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/" aria-label="Go back to home page">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-4xl font-bold">New Entry</h1>
          <p className="text-muted-foreground mt-2">
            Express your thoughts freely. Everything stays private on your device.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title (optional)</Label>
                <Input
                  id="title"
                  placeholder="Give your entry a title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg"
                  aria-describedby="title-description"
                />
                <span id="title-description" className="sr-only">
                  Optional title for your journal entry
                </span>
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
                  aria-describedby="content-description content-count"
                  aria-required="true"
                />
                <span id="content-description" className="sr-only">
                  Main content area for your journal entry. This field is required.
                </span>
                <p id="content-count" className="text-xs text-muted-foreground" aria-live="polite">
                  {content.length} characters
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleSave}
                  disabled={!content.trim() || isSaving}
                  size="lg"
                  className="flex-1"
                  aria-label={isSaving ? "Saving entry" : "Save journal entry"}
                >
                  <Save className="w-4 h-4 mr-2" aria-hidden="true" />
                  {isSaving ? "Saving..." : "Save Entry"}
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/" aria-label="Cancel and return to home">
                    Cancel
                  </Link>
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
      </main>
    </>
  )
}

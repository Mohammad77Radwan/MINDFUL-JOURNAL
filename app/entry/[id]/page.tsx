"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { storage } from "@/lib/storage"
import type { JournalEntry } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Edit, Trash2, Calendar } from "lucide-react"
import Link from "next/link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const moodIcons = {
  great: "😊",
  good: "🙂",
  okay: "😐",
  low: "😔",
  difficult: "😢",
}

export default function EntryPage() {
  const router = useRouter()
  const params = useParams()
  const [entry, setEntry] = useState<JournalEntry | null>(null)

  useEffect(() => {
    const id = params.id as string
    const foundEntry = storage.getEntry(id)
    setEntry(foundEntry)
  }, [params.id])

  const handleDelete = () => {
    if (entry) {
      storage.deleteEntry(entry.id)
      router.push("/")
    }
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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>

      <Card className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-3">{entry.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(entry.createdAt).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              {entry.mood && (
                <span className="flex items-center gap-1">
                  <span className="text-xl">{moodIcons[entry.mood]}</span>
                  <span className="capitalize">{entry.mood}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none mb-8">
          <p className="whitespace-pre-wrap leading-relaxed">{entry.content}</p>
        </div>

        <div className="flex gap-3 pt-6 border-t">
          <Button asChild>
            <Link href={`/entry/${entry.id}/edit`}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this entry?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your journal entry.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Card>
    </div>
  )
}

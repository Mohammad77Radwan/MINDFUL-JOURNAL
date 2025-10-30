"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { storage } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"
import { Download, Upload, Trash2, Globe, Shield, Database } from "lucide-react"
import { SkipToContent } from "@/components/skip-to-content"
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

export default function SettingsPage() {
  const { toast } = useToast()
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  const handleExport = () => {
    setIsExporting(true)
    try {
      const data = storage.exportData()
      const blob = new Blob([data], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `mindful-journal-backup-${new Date().toISOString().split("T")[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast({
        title: "Export successful",
        description: "Your journal data has been downloaded",
      })
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your data",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsImporting(true)
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const result = storage.importData(content)

        if (result.success) {
          toast({
            title: "Import successful",
            description: result.message,
          })
          window.location.reload()
        } else {
          toast({
            title: "Import failed",
            description: result.message,
            variant: "destructive",
          })
        }
      } catch (error) {
        toast({
          title: "Import failed",
          description: "Invalid file format",
          variant: "destructive",
        })
      } finally {
        setIsImporting(false)
      }
    }

    reader.readAsText(file)
  }

  const handleClearData = () => {
    storage.clearAllData()
    toast({
      title: "Data cleared",
      description: "All journal entries have been deleted",
    })
    window.location.href = "/"
  }

  return (
    <>
      <SkipToContent />
      <main id="main-content" className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="font-serif text-4xl text-foreground mb-2">Settings</h1>
            <p className="text-muted-foreground">Manage your journal data and preferences</p>
          </div>

          <div className="space-y-6">
            {/* Privacy Section */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl text-foreground mb-2">Privacy First</h2>
                  <p className="text-muted-foreground mb-4">
                    All your journal entries are stored locally on your device. No data is ever sent to external
                    servers. Your thoughts remain completely private.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>100% Local Storage</span>
                    <span className="mx-2">•</span>
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>No External Requests</span>
                    <span className="mx-2">•</span>
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span>Offline Capable</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Data Management Section */}
            <Card className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Database className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl text-foreground mb-2">Data Management</h2>
                  <p className="text-muted-foreground">
                    Export your journal for backup or import from a previous backup
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <Label className="text-base font-medium">Export Data</Label>
                    <p className="text-sm text-muted-foreground mt-1">Download all your journal entries as JSON</p>
                  </div>
                  <Button onClick={handleExport} disabled={isExporting} variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    {isExporting ? "Exporting..." : "Export"}
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <Label className="text-base font-medium">Import Data</Label>
                    <p className="text-sm text-muted-foreground mt-1">Restore from a previous backup file</p>
                  </div>
                  <Button asChild variant="outline" disabled={isImporting}>
                    <label className="cursor-pointer">
                      <Upload className="w-4 h-4 mr-2" />
                      {isImporting ? "Importing..." : "Import"}
                      <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                    </label>
                  </Button>
                </div>
              </div>
            </Card>

            {/* Internationalization Section */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl text-foreground mb-2">Language</h2>
                  <p className="text-muted-foreground mb-4">
                    Currently set to English (US). Additional languages coming soon.
                  </p>
                  <Button variant="outline" disabled>
                    English (US)
                  </Button>
                </div>
              </div>
            </Card>

            {/* Danger Zone */}
            <Card className="p-6 border-destructive/50">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-destructive/10">
                  <Trash2 className="w-6 h-6 text-destructive" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl text-foreground mb-2">Danger Zone</h2>
                  <p className="text-muted-foreground mb-4">
                    Permanently delete all journal entries and data. This action cannot be undone.
                  </p>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear All Data
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will permanently delete all your journal entries, mood data, and statistics. This action
                          cannot be undone. Consider exporting your data first.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleClearData}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          Delete Everything
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}

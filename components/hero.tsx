"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Lock, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <Lock className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">100% Private • All Data Stays Local</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
          Your thoughts,
          <br />
          <span className="text-primary">your sanctuary</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty leading-relaxed">
          A mindful journaling experience powered by Chrome's built-in AI. Get writing prompts, insights, and
          summaries—all processed locally on your device.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="text-base px-8" asChild>
            <Link href="/write">
              <BookOpen className="w-5 h-5 mr-2" />
              Start Writing
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
            Learn More
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Complete Privacy</h3>
            <p className="text-sm text-muted-foreground">No cloud storage. Your entries never leave your device.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-sm text-muted-foreground">Get writing prompts and summaries using Chrome AI.</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Mindful Tracking</h3>
            <p className="text-sm text-muted-foreground">Track your mood and build a consistent journaling habit.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

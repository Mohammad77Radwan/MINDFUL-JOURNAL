"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Shield, Sparkles, Lock, Wifi } from "lucide-react"

const ONBOARDING_KEY = "mindful_journal_onboarding_complete"

export function OnboardingDialog() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem(ONBOARDING_KEY)
    if (!hasSeenOnboarding) {
      setOpen(true)
    }
  }, [])

  const handleComplete = () => {
    localStorage.setItem(ONBOARDING_KEY, "true")
    setOpen(false)
  }

  const steps = [
    {
      icon: Shield,
      title: "Welcome to Mindful Journal",
      description:
        "Your private space for reflection and growth. All your thoughts stay on your device—no cloud, no servers, no tracking.",
    },
    {
      icon: Sparkles,
      title: "AI-Powered Insights",
      description:
        "Get writing prompts, improve your entries, and discover patterns in your mood—all powered by Chrome's built-in AI running locally on your device.",
    },
    {
      icon: Lock,
      title: "Complete Privacy",
      description:
        "Your journal entries never leave your device. All AI processing happens locally using Chrome's built-in AI APIs. Your thoughts are yours alone.",
    },
    {
      icon: Wifi,
      title: "Works Offline",
      description:
        "Journal anytime, anywhere. Mindful Journal works completely offline, so you can write even without an internet connection.",
    },
  ]

  const currentStep = steps[step]
  const Icon = currentStep.icon

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-center text-2xl">{currentStep.title}</DialogTitle>
          <DialogDescription className="text-center text-base pt-2">{currentStep.description}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-col gap-2">
          <div className="flex justify-center gap-1 mb-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 w-8 rounded-full transition-colors ${index === step ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
          <div className="flex gap-2 w-full">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(step + 1)} className="flex-1">
                Next
              </Button>
            ) : (
              <Button onClick={handleComplete} className="flex-1">
                Get Started
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

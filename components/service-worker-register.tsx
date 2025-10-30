"use client"

import { useEffect } from "react"

export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator && typeof window !== "undefined" && window.location.hostname !== "localhost") {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => {
          // Service Worker registered successfully
        })
        .catch(() => {
          // Service Worker registration failed silently
        })
    }
  }, [])

  return null
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function AIWarmupButton() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setStatus(null);

    try {
      const g = (typeof window !== "undefined" ? window : self) as any;

      const tasks = [
        g.LanguageModel?.create?.({ outputLanguage: "en" }),
        g.Summarizer?.create?.(),
        g.Writer?.create?.(),
        g.Rewriter?.create?.(),
        g.Proofreader?.create?.(),
      ].filter(Boolean);

      await Promise.allSettled(tasks);

      const tAvail = await g.Translator?.availability?.({
        sourceLanguage: "en",
        targetLanguage: "en",
      });
      const dAvail = await g.LanguageDetector?.availability?.();

      setStatus(`✅ Warm-up complete! Translator: ${tAvail}, Detector: ${dAvail}`);
    } catch (e: any) {
      setStatus(`❌ Warm-up failed: ${e?.message || e}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2 mt-4">
      <Button onClick={handleClick} disabled={loading}>
        {loading ? "Warming up..." : "🔋 Warm Up Built-In AI"}
      </Button>
      {status && (
        <p className={`text-sm ${status.startsWith("✅") ? "text-green-600" : "text-red-600"}`}>
          {status}
        </p>
      )}
    </div>
  );
}

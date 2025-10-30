// lib/insights.ts
import { createSession } from "./chrome-ai"

export type Entry = { id: string; content: string; createdAt: string | Date }

function byRecent(a: Entry, b: Entry) {
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

function sliceDays(entries: Entry[], days: number) {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return entries.filter(e => new Date(e.createdAt).getTime() >= cutoff).sort(byRecent);
}

function joinForModel(entries: Entry[], maxChars = 20000) {
  const text = entries.map(e => `• ${new Date(e.createdAt).toDateString()}: ${e.content}`).join("\n");
  return text.length > maxChars ? text.slice(0, maxChars) : text;
}

export async function generateWeeklyOverview(entries: Entry[]): Promise<string> {
  const recent = sliceDays(entries, 7);
  if (recent.length === 0) return "No entries this week to summarize.";
  const text = joinForModel(recent);

  // Use Language Model for maximum compatibility
  const lm = await createSession("LanguageModel", { outputLanguage: "en" });
  const result = await lm.prompt(
`Summarize the following journal entries from the last 7 days as concise bullet points (3–6 bullets).
Focus on key themes, mood patterns, and notable highlights. Use hyphen bullets. Return only the bullets.

${text}`
  );
  lm.destroy?.();
  return (result || "").toString().trim();
}


export async function generateMonthlyOverview(entries: Entry[]): Promise<string> {
  const recent = sliceDays(entries, 30);
  if (recent.length === 0) return "No entries this month to summarize.";
  const text = joinForModel(recent);

  // Use Language Model for maximum compatibility
  const lm = await createSession("LanguageModel", { outputLanguage: "en" });
  const result = await lm.prompt(
`Summarize the following journal entries from the last 30 days in a concise paragraph (3–5 sentences).
Emphasize overall themes, recurring moods, and key highlights. Return only the paragraph.

${text}`
  );
  lm.destroy?.();
  return (result || "").toString().trim();
}


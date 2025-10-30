// lib/streak.ts
export type Entry = { id: string; content: string; createdAt: string | Date }

function dateKey(d: Date) {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function computeTotals(entries: Entry[]) {
  return { totalEntries: entries.length };
}

export function computeCurrentStreak(entries: Entry[]) {
  if (!entries.length) return 0;
  const days = new Set(entries.map(e => dateKey(new Date(e.createdAt))));
  let streak = 0;
  const today = new Date();
  for (let i = 0; ; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    if (days.has(dateKey(d))) streak++;
    else break;
  }
  return streak;
}

export function computeLongestStreak(entries: Entry[]) {
  if (!entries.length) return 0;
  const days = Array.from(new Set(entries.map(e => dateKey(new Date(e.createdAt))))).sort();
  let longest = 1;
  let run = 1;
  for (let i = 1; i < days.length; i++) {
    const prev = new Date(days[i - 1]);
    const cur = new Date(days[i]);
    const diff = (cur.getTime() - prev.getTime()) / (24 * 60 * 60 * 1000);
    if (diff === 1) run++;
    else run = 1;
    if (run > longest) longest = run;
  }
  return longest;
}

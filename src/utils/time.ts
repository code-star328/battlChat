export function minutes(ms: number) { return Math.floor(ms / 60000) }
export function seconds(ms: number) { return Math.floor((ms % 60000) / 1000) }

export function formatCountdown(ms: number) {
  const m = String(minutes(ms)).padStart(2, '0')
  const s = String(seconds(ms)).padStart(2, '0')
  return `${m}:${s}`
}

export function isRoomOpen(startIso: string, now = new Date()) {
  const openWindowMinutes = 15
  const gameDurationMinutes = 120
  const start = new Date(startIso).getTime()
  const openAt = start - openWindowMinutes * 60000
  const closeAt = start + gameDurationMinutes * 60000
  const t = now.getTime()
  if (t < openAt) return { open: false, opensInMs: openAt - t, closesInMs: closeAt - t }
  if (t > closeAt) return { open: false, opensInMs: 0, closesInMs: 0 }
  return { open: true, opensInMs: 0, closesInMs: closeAt - t }
}

export function currentPhase(startIso: string, now = new Date()) {
  // Simple model: 12-min quarters, 2-min breaks
  const start = new Date(startIso).getTime()
  const t = now.getTime()
  const elapsed = (t - start) / 60000
  if (elapsed < 0) return "Pre-game"
  if (elapsed < 12) return "Q1"
  if (elapsed < 14) return "End Q1"
  if (elapsed < 26) return "Q2"
  if (elapsed < 38) return "Halftime"
  if (elapsed < 50) return "Q3"
  if (elapsed < 52) return "End Q3"
  if (elapsed < 64) return "Q4"
  return "Final"
}

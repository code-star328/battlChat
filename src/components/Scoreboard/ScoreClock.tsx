import { useEffect, useMemo, useState } from "react"
import { currentPhase, formatCountdown, isRoomOpen } from "@/utils/time"
import { useAppState } from "@/state/AppStateProvider"

export function ScoreClock({ startTime, home, away }: { startTime: string; home: string; away: string }) {
  const { teams } = useAppState()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const status = isRoomOpen(startTime, now)
  const phase = currentPhase(startTime, now)

  const homeTeam = teams[home.toLowerCase()]
  const awayTeam = teams[away.toLowerCase()]

  const barStyle = useMemo(() => {
    const a = awayTeam?.primary || 'hsl(var(--muted-foreground))'
    const h = homeTeam?.primary || 'hsl(var(--muted-foreground))'
    return { background: `linear-gradient(90deg, ${a} 0%, ${h} 100%)` }
  }, [homeTeam, awayTeam])

  return (
    <div className="sticky top-14 z-20 border-b border-border bg-background/80 backdrop-blur">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-3 w-3 rounded-full" style={{ backgroundColor: awayTeam?.primary }} />
            <strong>{away}</strong>
            <span className="text-muted-foreground">@</span>
            <strong>{home}</strong>
            <span className="inline-flex h-3 w-3 rounded-full ml-3" style={{ backgroundColor: homeTeam?.primary }} />
          </div>
          <div className="text-sm text-muted-foreground">
            {status.open ? (
              <span className="text-primary font-medium">{phase}</span>
            ) : status.opensInMs > 0 ? (
              <span>Opens in {formatCountdown(status.opensInMs)}</span>
            ) : (
              <span>Closed</span>
            )}
          </div>
        </div>
        <div className="mt-3 h-1.5 w-full rounded-full" style={barStyle} />
      </div>
    </div>
  )
}

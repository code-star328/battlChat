import { Helmet } from "react-helmet-async"
import { useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { useAppState } from "@/state/AppStateProvider"
import { ScoreClock } from "@/components/Scoreboard/ScoreClock"
import ChatRoomView from "@/components/Chat/ChatRoomView"
import { toast } from "sonner"

export default function ChatRoom() {
  const { id } = useParams()
  const { schedule, friends, teams } = useAppState()
  const game = schedule.find((g) => g.id === id)

  useEffect(() => {
    // Simulate a friend joining shortly after entering
    const online = friends.filter((f) => f.isOnline)
    const who = online[Math.floor(Math.random() * online.length)]
    const t = setTimeout(() => {
      if (who)
        toast(`${who.name} joined the room`, { description: "Say hi!", position: "top-right" })
    }, 1500)
    return () => clearTimeout(t)
  }, [id])

  if (!game) {
    return (
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-2">Room not found</h1>
        <p className="text-muted-foreground mb-6">This chat room does not exist or the schedule hasn't been loaded.</p>
        <Link to="/schedule" className="text-primary">Back to schedule</Link>
      </main>
    )
  }

  const home = teams[game.home.toLowerCase()]
  const away = teams[game.away.toLowerCase()]

  return (
    <main>
      <Helmet>
        <title>{`${game.away} @ ${game.home}`} | BATTL.ca</title>
        <meta name="description" content={`Live text chat for ${game.away} at ${game.home}.`} />
        <link rel="canonical" href={`/chat/${game.id}`} />
      </Helmet>

      <div className="relative">
        <div className="h-32 w-full" style={{
          background: `linear-gradient(135deg, ${away?.primary || 'hsl(var(--muted))'} 0%, ${home?.primary || 'hsl(var(--muted))'} 100%)`
        }} />
        <div className="container mx-auto px-4 -mt-14 pb-6">
          <div className="rounded-xl border border-border bg-background/80 backdrop-blur p-5 shadow-[var(--shadow-elevated)]">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">{game.away} @ {game.home}</h1>
              <span className="text-sm text-muted-foreground">{new Date(game.startTime).toLocaleString()}</span>
            </div>
            <p className="text-muted-foreground">Text-only chat. Keep it civil and enjoy the game.</p>
          </div>
        </div>
      </div>

      <ScoreClock startTime={game.startTime} home={game.home} away={game.away} />

      <div className="container mx-auto px-4 py-8">
        <ChatRoomView roomId={game.id} />
      </div>
    </main>
  )
}

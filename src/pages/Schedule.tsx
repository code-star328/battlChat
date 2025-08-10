import { Helmet } from "react-helmet-async"
import { Button } from "@/components/ui/button"
import CSVUploader from "@/components/CSV/CSVUploader"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppState } from "@/state/AppStateProvider"
import { isRoomOpen } from "@/utils/time"
import { NavLink } from "react-router-dom"

export default function Schedule() {
  const { schedule, teams } = useAppState()

  return (
    <main className="container mx-auto px-4 py-10 space-y-10">
      <Helmet>
        <title>Schedule | BATTL.ca</title>
        <meta name="description" content="Import schedules via CSV and browse upcoming game chat rooms on BATTL.ca." />
        <link rel="canonical" href="/schedule" />
      </Helmet>

      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Schedule</h1>
        <p className="text-muted-foreground">Upload CSVs or use the demo data below. Rooms open 15 minutes before tip-off.</p>
        <CSVUploader />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Upcoming Games</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {schedule.map((g) => {
            const open = isRoomOpen(g.startTime)
            const home = teams[g.home.toLowerCase()]
            const away = teams[g.away.toLowerCase()]

            return (
              <Card key={g.id} className="overflow-hidden">
                <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${away?.primary || 'hsl(var(--muted))'} 0%, ${home?.primary || 'hsl(var(--muted))'} 100%)` }} />
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{g.away} @ {g.home}</span>
                    <span className="text-sm text-muted-foreground">{new Date(g.startTime).toLocaleString()}</span>
                  </CardTitle>
                  <CardDescription>{g.league || 'Game'}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className={`h-2 w-2 rounded-full ${open.open ? 'bg-primary' : 'bg-muted-foreground'}`} />
                    {open.open ? 'Open' : 'Closed'}
                  </div>
                  <Button asChild variant={open.open ? 'hero' : 'secondary'} size="sm" disabled={!open.open}>
                    <NavLink to={`/chat/${g.id}`}>Enter Chat</NavLink>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </main>
  )
}

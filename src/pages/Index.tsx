import { Helmet } from "react-helmet-async"
import { Button } from "@/components/ui/button"
import { NavLink } from "react-router-dom"

const Index = () => {
  return (
    <main>
      <Helmet>
        <title>BATTL.ca — Live Sports Chat</title>
        <meta name="description" content="Text-only live game chat rooms. Import team colors & schedules via CSV. Friends & join alerts. Scoreclock included." />
        <link rel="canonical" href="/" />
      </Helmet>

      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -inset-40 opacity-30 blur-3xl bg-[radial-gradient(50%_40%_at_50%_50%,hsl(var(--brand)/0.35),transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">Text‑only live sports chat rooms synced to the game.</h1>
            <p className="text-lg text-muted-foreground max-w-prose">BATTL.ca opens rooms around real games, styled with team colors you import via CSV. Bring your friends, get join alerts, and keep the scoreclock pinned.</p>
            <div className="flex gap-4">
              <Button asChild variant="hero" size="xl">
                <NavLink to="/schedule">Browse Schedule</NavLink>
              </Button>
              <Button asChild variant="secondary">
                <a href="#how">How it works</a>
              </Button>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-secondary p-6 shadow-[var(--shadow-elevated)]">
            <div className="aspect-[16/10] w-full rounded-lg bg-gradient-to-br from-[hsl(var(--brand)/0.25)] to-[hsl(var(--brand-2)/0.25)] grid place-items-center">
              <div className="text-center">
                <div className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--brand))] to-[hsl(var(--brand-2))]">BATTL</div>
                <div className="text-sm text-muted-foreground tracking-wide">Web + Mobile Ready (Frontend MVP)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
        <div className="rounded-lg border border-border p-6 bg-secondary">
          <h2 className="font-semibold mb-2">CSV‑Driven</h2>
          <p className="text-muted-foreground">Import official team colors and game schedules to instantly theme and open rooms.</p>
        </div>
        <div className="rounded-lg border border-border p-6 bg-secondary">
          <h2 className="font-semibold mb-2">Friends & Alerts</h2>
          <p className="text-muted-foreground">Add friends and get notified when they join your room.</p>
        </div>
        <div className="rounded-lg border border-border p-6 bg-secondary">
          <h2 className="font-semibold mb-2">Pinned Scoreclock</h2>
          <p className="text-muted-foreground">Game phase is always visible: pre‑game to final.</p>
        </div>
      </section>
    </main>
  )
}

export default Index


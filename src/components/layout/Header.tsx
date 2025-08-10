import { NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function Header() {
  const navCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"

  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <NavLink to="/" className="font-semibold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[hsl(var(--brand))] to-[hsl(var(--brand-2))]">BATTL.ca</span>
        </NavLink>
        <nav className="flex items-center gap-6">
          <NavLink to="/schedule" className={navCls} end>
            Schedule
          </NavLink>
          <NavLink to="/friends" className={navCls} end>
            Friends
          </NavLink>
          <Button asChild variant="hero" size="sm">
            <a href="/schedule">Open a Room</a>
          </Button>
        </nav>
      </div>
    </header>
  )
}

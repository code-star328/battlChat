import { Helmet } from "react-helmet-async"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppState } from "@/state/AppStateProvider"

export default function Friends() {
  const { friends, addFriend, toggleFriendOnline } = useAppState()

  const handleAdd: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    const name = String(fd.get("name") || "")
    addFriend(name)
    form.reset()
  }

  return (
    <main className="container mx-auto px-4 py-10 space-y-8">
      <Helmet>
        <title>Friends | BATTL.ca</title>
        <meta name="description" content="Manage your BATTL.ca friends and online status. Get alerts when friends join chat rooms." />
        <link rel="canonical" href="/friends" />
      </Helmet>

      <section className="space-y-4">
        <h1 className="text-3xl font-bold">Friends</h1>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input name="name" placeholder="Add a friend by name" className="flex-1 bg-background/60 border border-border rounded-md px-3 h-10 outline-none focus:ring-2 focus:ring-ring" />
          <Button type="submit" variant="hero">Add</Button>
        </form>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {friends.map((f) => (
          <Card key={f.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{f.name}</span>
                <span className={`h-2 w-2 rounded-full ${f.isOnline ? 'bg-primary' : 'bg-muted-foreground'}`} />
              </CardTitle>
              <CardDescription>{f.isOnline ? 'Online' : 'Offline'}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" onClick={() => toggleFriendOnline(f.id)}>
                Toggle Online
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}

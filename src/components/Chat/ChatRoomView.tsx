import { useEffect, useMemo, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAppState } from "@/state/AppStateProvider"

export default function ChatRoomView({ roomId }: { roomId: string }) {
  const { getMessages, addMessage } = useAppState()
  const messages = getMessages(roomId)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages.length])

  const handleSend = () => {
    const text = inputRef.current?.value || ""
    if (!text.trim()) return
    addMessage(roomId, "You", text.trim())
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <Card className="bg-secondary">
      <CardContent className="p-0">
        <div ref={listRef} className="h-[52vh] overflow-y-auto p-4 space-y-3">
          {messages.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-10">Be the first to comment.</p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[hsl(var(--brand))] to-[hsl(var(--brand-2))]" />
                <div>
                  <div className="text-xs text-muted-foreground">{m.author} • {new Date(m.createdAt).toLocaleTimeString()}</div>
                  <div className="text-sm">{m.text}</div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="p-3 border-t border-border flex items-center gap-3">
          <input ref={inputRef} placeholder="Type a message" className="flex-1 bg-background/60 border border-border rounded-md px-3 h-10 outline-none focus:ring-2 focus:ring-ring" />
          <Button variant="hero" size="sm" onClick={handleSend}>Send</Button>
        </div>
      </CardContent>
    </Card>
  )
}

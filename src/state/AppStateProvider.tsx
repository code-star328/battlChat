import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import { Friend, Game, Message, Team } from "@/types"
import { toast } from "@/hooks/use-toast"

interface AppState {
  teams: Record<string, Team>
  schedule: Game[]
  friends: Friend[]
  getMessages: (roomId: string) => Message[]
  addMessage: (roomId: string, author: string, text: string) => void
  setTeamsFromCSV: (teams: Team[]) => void
  setScheduleFromCSV: (games: Game[]) => void
  addFriend: (name: string) => void
  toggleFriendOnline: (id: string) => void
}

const AppStateContext = createContext<AppState | undefined>(undefined)

const LS_KEYS = {
  teams: "battl_teams",
  schedule: "battl_schedule",
  friends: "battl_friends",
  messages: "battl_messages",
}

type MessagesMap = Record<string, Message[]>

const defaultTeams: Team[] = [
  { name: "Toronto Raptors", primary: "#CE1141", secondary: "#000000" },
  { name: "Boston Celtics", primary: "#007A33", secondary: "#BA9653" },
]

const nowIso = () => new Date().toISOString()

const defaultSchedule: Game[] = [
  {
    id: "raptors-vs-celtics-demo",
    home: "Toronto Raptors",
    away: "Boston Celtics",
    startTime: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 min from now
    league: "NBA",
  },
]

const defaultFriends: Friend[] = [
  { id: "f1", name: "Alex", isOnline: true },
  { id: "f2", name: "Sam", isOnline: false },
  { id: "f3", name: "Jordan", isOnline: true },
]

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [teams, setTeams] = useState<Record<string, Team>>({})
  const [schedule, setSchedule] = useState<Game[]>([])
  const [friends, setFriends] = useState<Friend[]>([])
  const [messages, setMessages] = useState<MessagesMap>({})

  // Load from localStorage once
  useEffect(() => {
    try {
      const t = JSON.parse(localStorage.getItem(LS_KEYS.teams) || "null") as Record<string, Team> | null
      const s = JSON.parse(localStorage.getItem(LS_KEYS.schedule) || "null") as Game[] | null
      const f = JSON.parse(localStorage.getItem(LS_KEYS.friends) || "null") as Friend[] | null
      const m = JSON.parse(localStorage.getItem(LS_KEYS.messages) || "null") as MessagesMap | null

      if (t && Object.keys(t).length) setTeams(t)
      else setTeams(Object.fromEntries(defaultTeams.map((x) => [x.name.toLowerCase(), x])))

      if (s && s.length) setSchedule(s)
      else setSchedule(defaultSchedule)

      if (f && f.length) setFriends(f)
      else setFriends(defaultFriends)

      if (m) setMessages(m)
    } catch (e) {
      console.warn("Failed to parse local state, resetting", e)
      setTeams(Object.fromEntries(defaultTeams.map((x) => [x.name.toLowerCase(), x])))
      setSchedule(defaultSchedule)
      setFriends(defaultFriends)
    }
  }, [])

  // Persist
  useEffect(() => {
    localStorage.setItem(LS_KEYS.teams, JSON.stringify(teams))
  }, [teams])
  useEffect(() => {
    localStorage.setItem(LS_KEYS.schedule, JSON.stringify(schedule))
  }, [schedule])
  useEffect(() => {
    localStorage.setItem(LS_KEYS.friends, JSON.stringify(friends))
  }, [friends])
  useEffect(() => {
    localStorage.setItem(LS_KEYS.messages, JSON.stringify(messages))
  }, [messages])

  const getMessages = (roomId: string) => messages[roomId] || []

  const addMessage = (roomId: string, author: string, text: string) => {
    const entry: Message = { id: Math.random().toString(36).slice(2), roomId, author, text, createdAt: nowIso() }
    setMessages((prev) => ({ ...prev, [roomId]: [...(prev[roomId] || []), entry] }))
  }

  const setTeamsFromCSV = (list: Team[]) => {
    const normalized: Record<string, Team> = {}
    list.forEach((t) => {
      if (!t?.name || !t?.primary) return
      normalized[t.name.toLowerCase()] = { name: t.name, primary: t.primary, secondary: t.secondary }
    })
    setTeams(normalized)
    toast({ title: "Teams updated", description: `${Object.keys(normalized).length} teams loaded from CSV` })
  }

  const setScheduleFromCSV = (games: Game[]) => {
    const cleaned = games.filter((g) => g.id && g.home && g.away && g.startTime)
    setSchedule(cleaned)
    toast({ title: "Schedule updated", description: `${cleaned.length} games loaded from CSV` })
  }

  const addFriend = (name: string) => {
    if (!name.trim()) return
    const exists = friends.some((f) => f.name.toLowerCase() === name.toLowerCase())
    if (exists) {
      toast({ title: "Friend exists", description: `${name} is already in your list.` })
      return
    }
    setFriends((prev) => [...prev, { id: Math.random().toString(36).slice(2), name, isOnline: Math.random() > 0.5 }])
  }

  const toggleFriendOnline = (id: string) => {
    setFriends((prev) => prev.map((f) => (f.id === id ? { ...f, isOnline: !f.isOnline } : f)))
  }

  const value = useMemo(
    () => ({ teams, schedule, friends, getMessages, addMessage, setTeamsFromCSV, setScheduleFromCSV, addFriend, toggleFriendOnline }),
    [teams, schedule, friends, messages]
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider")
  return ctx
}

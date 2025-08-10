export type HSLString = string

export interface Team {
  name: string
  primary: string // color string (hex or hsl)
  secondary?: string
}

export interface Game {
  id: string
  home: string
  away: string
  startTime: string // ISO
  league?: string
}

export interface Friend {
  id: string
  name: string
  isOnline: boolean
}

export interface Message {
  id: string
  roomId: string
  author: string
  text: string
  createdAt: string // ISO
}

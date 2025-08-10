import Papa from "papaparse"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppState } from "@/state/AppStateProvider"
import { Game, Team } from "@/types"

function parseTeams(csvText: string): Team[] {
  const { data } = Papa.parse(csvText.trim(), { header: true })
  return (data as any[]).map((row) => ({
    name: String(row.team || row.name || '').trim(),
    primary: String(row.primary || row.primary_color || '').trim(),
    secondary: String(row.secondary || row.secondary_color || '').trim() || undefined,
  }))
}

function parseSchedule(csvText: string): Game[] {
  const { data } = Papa.parse(csvText.trim(), { header: true })
  return (data as any[]).map((row, idx) => ({
    id: String(row.id || row.game_id || idx).trim(),
    home: String(row.home || row.home_team || '').trim(),
    away: String(row.away || row.away_team || '').trim(),
    startTime: String(row.startTime || row.start_time || row.start || '').trim(),
    league: String(row.league || '').trim() || undefined,
  }))
}

export default function CSVUploader() {
  const { setTeamsFromCSV, setScheduleFromCSV } = useAppState()

  const handleTeams = async (file?: File | null) => {
    if (!file) return
    const text = await file.text()
    const teams = parseTeams(text)
    setTeamsFromCSV(teams)
  }

  const handleSchedule = async (file?: File | null) => {
    if (!file) return
    const text = await file.text()
    const games = parseSchedule(text)
    setScheduleFromCSV(games)
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="bg-secondary">
        <CardHeader>
          <CardTitle>Import Team Colors (CSV)</CardTitle>
          <CardDescription>Columns: team,name,primary,secondary</CardDescription>
        </CardHeader>
        <CardContent>
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => handleTeams(e.target.files?.[0])}
            className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border file:border-border file:bg-background file:px-4 file:py-2 file:text-foreground hover:file:bg-muted"
          />
        </CardContent>
      </Card>

      <Card className="bg-secondary">
        <CardHeader>
          <CardTitle>Import Schedule (CSV)</CardTitle>
          <CardDescription>Columns: id,home,away,startTime,league</CardDescription>
        </CardHeader>
        <CardContent>
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => handleSchedule(e.target.files?.[0])}
            className="block w-full text-sm text-muted-foreground file:mr-4 file:rounded-md file:border file:border-border file:bg-background file:px-4 file:py-2 file:text-foreground hover:file:bg-muted"
          />
        </CardContent>
      </Card>
    </div>
  )
}

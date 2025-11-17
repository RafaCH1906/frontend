"use client"

import { Button } from "@/components/ui/button"

interface League {
  id: string
  name: string
  country: string
  emoji: string
}

interface LeagueFilterProps {
  leagues: League[]
  selectedLeague: string | null
  onSelect: (leagueId: string | null) => void
}

export default function LeagueFilter({ leagues, selectedLeague, onSelect }: LeagueFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selectedLeague === null ? "default" : "outline"}
        onClick={() => onSelect(null)}
        className={selectedLeague === null ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
      >
        All Leagues
      </Button>

      {leagues.map((league) => (
        <Button
          key={league.id}
          variant={selectedLeague === league.id ? "default" : "outline"}
          onClick={() => onSelect(league.id)}
          className={selectedLeague === league.id ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
        >
          <span className="mr-2">{league.emoji}</span>
          <span className="hidden sm:inline">{league.name}</span>
          <span className="sm:hidden">{league.country}</span>
        </Button>
      ))}
    </div>
  )
}

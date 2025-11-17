"use client"

import { useState } from "react"
import MatchCard from "@/components/match-card"
import LeagueFilter from "@/components/league-filter"

interface BettingContentProps {
  onAddBet: (bet: any) => void
  selectedBets: any[]
}

const LEAGUES = [
  { id: "la-liga", name: "La Liga", country: "Spain", emoji: "🇪🇸" },
  { id: "liga-1-max", name: "Liga 1 Max", country: "Peru", emoji: "🇵🇪" },
  { id: "champions-league", name: "Champions League", country: "Europe", emoji: "🏆" },
  { id: "bundesliga", name: "Bundesliga", country: "Germany", emoji: "🇩🇪" },
  { id: "serie-a", name: "Serie A", country: "Italy", emoji: "🇮🇹" },
]

const SAMPLE_MATCHES = [
  {
    id: 1,
    league: "la-liga",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    time: "20:30",
    odds: { home: 1.85, draw: 3.6, away: 4.2 },
  },
  {
    id: 2,
    league: "la-liga",
    homeTeam: "Atlético Madrid",
    awayTeam: "Valencia",
    time: "18:00",
    odds: { home: 1.65, draw: 3.8, away: 5.0 },
  },
  {
    id: 3,
    league: "liga-1-max",
    homeTeam: "Alianza Lima",
    awayTeam: "Universitario",
    time: "19:30",
    odds: { home: 2.1, draw: 3.2, away: 3.5 },
  },
  {
    id: 4,
    league: "liga-1-max",
    homeTeam: "Sporting Cristal",
    awayTeam: "Boca Juniors",
    time: "20:00",
    odds: { home: 1.95, draw: 3.4, away: 3.8 },
  },
  {
    id: 5,
    league: "champions-league",
    homeTeam: "Bayern Munich",
    awayTeam: "PSG",
    time: "21:00",
    odds: { home: 2.05, draw: 3.5, away: 3.75 },
  },
  {
    id: 6,
    league: "champions-league",
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    time: "20:30",
    odds: { home: 1.9, draw: 3.6, away: 4.0 },
  },
  {
    id: 7,
    league: "bundesliga",
    homeTeam: "Borussia Dortmund",
    awayTeam: "Bayern Munich",
    time: "19:30",
    odds: { home: 2.2, draw: 3.3, away: 3.4 },
  },
  {
    id: 8,
    league: "serie-a",
    homeTeam: "Juventus",
    awayTeam: "AC Milan",
    time: "18:00",
    odds: { home: 1.75, draw: 3.7, away: 4.8 },
  },
]

export default function BettingContent({ onAddBet, selectedBets }: BettingContentProps) {
  const [selectedLeague, setSelectedLeague] = useState<string | null>(null)

  const filteredMatches = selectedLeague ? SAMPLE_MATCHES.filter((m) => m.league === selectedLeague) : SAMPLE_MATCHES

  return (
    <div className="space-y-6">
      {/* League Filter */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Select a League</h2>
        <LeagueFilter leagues={LEAGUES} selectedLeague={selectedLeague} onSelect={setSelectedLeague} />
      </div>

      {/* Matches Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            {selectedLeague ? LEAGUES.find((l) => l.id === selectedLeague)?.name : "All Matches"}
          </h2>
          <span className="text-sm text-muted-foreground">{filteredMatches.length} matches</span>
        </div>

        <div className="grid gap-4 md:gap-3">
          {filteredMatches.map((match) => (
            <MatchCard 
              key={match.id} 
              match={match} 
              onAddBet={onAddBet}
              selectedBets={selectedBets}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

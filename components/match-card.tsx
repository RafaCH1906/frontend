"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown } from 'lucide-react'
import MatchDetailsModal from "@/components/match-details-modal"

interface MatchCardProps {
  match: {
    id: number
    homeTeam: string
    awayTeam: string
    time: string
    odds: { home: number; draw: number; away: number }
  }
  onAddBet: (bet: any) => void
  selectedBets: any[]
}

export default function MatchCard({ match, onAddBet, selectedBets }: MatchCardProps) {
  const [showDetails, setShowDetails] = useState(false)

  const isResultBetSelected = (type: "home" | "draw" | "away") => {
    return selectedBets.some(
      (bet) => bet.matchId === match.id && bet.betType === "result" && bet.type === type
    )
  }

  const handleBet = (type: "home" | "draw" | "away") => {
    onAddBet({
      match: `${match.homeTeam} vs ${match.awayTeam}`,
      type,
      odds: match.odds[type],
      matchId: match.id,
      betType: "result",
    })
  }

  return (
    <>
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex-1">
            <div className="text-sm text-muted-foreground mb-2">{match.time}</div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">{match.homeTeam}</span>
              <span className="text-xs text-muted-foreground mx-2">vs</span>
              <span className="font-semibold text-foreground">{match.awayTeam}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBet("home")}
            className={`flex flex-col items-center h-auto py-2 transition-colors ${
              isResultBetSelected("home")
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <span className="text-xs text-muted-foreground">1</span>
            <span className="font-bold text-base">{match.odds.home.toFixed(2)}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBet("draw")}
            className={`flex flex-col items-center h-auto py-2 transition-colors ${
              isResultBetSelected("draw")
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <span className="text-xs text-muted-foreground">X</span>
            <span className="font-bold text-base">{match.odds.draw.toFixed(2)}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleBet("away")}
            className={`flex flex-col items-center h-auto py-2 transition-colors ${
              isResultBetSelected("away")
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <span className="text-xs text-muted-foreground">2</span>
            <span className="font-bold text-base">{match.odds.away.toFixed(2)}</span>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetails(true)}
          className="w-full flex items-center justify-center gap-2 text-accent hover:bg-accent/10"
        >
          <span className="text-sm">Goals, Cards, Corners & Shots</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </Card>

      <MatchDetailsModal 
        match={match} 
        isOpen={showDetails} 
        onClose={() => setShowDetails(false)} 
        onAddBet={onAddBet}
        selectedBets={selectedBets}
      />
    </>
  )
}

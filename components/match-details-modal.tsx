"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react'

interface MatchDetailsModalProps {
  match: {
    id: number
    homeTeam: string
    awayTeam: string
    time: string
    odds: { home: number; draw: number; away: number }
  }
  isOpen: boolean
  onClose: () => void
  onAddBet: (bet: any) => void
  selectedBets: any[]
}

const BET_OPTIONS = {
  goals: {
    label: "Total Goals",
    options: [
      { label: "Under 2.5", odds: 1.5, value: "under_2.5" },
      { label: "Over 2.5", odds: 2.6, value: "over_2.5" },
      { label: "Under 3.5", odds: 1.3, value: "under_3.5" },
      { label: "Over 3.5", odds: 3.2, value: "over_3.5" },
    ],
  },
  cards: {
    label: "Total Cards",
    options: [
      { label: "Under 3.5", odds: 1.6, value: "under_3.5" },
      { label: "Over 3.5", odds: 2.4, value: "over_3.5" },
      { label: "Under 4.5", odds: 1.4, value: "under_4.5" },
      { label: "Over 4.5", odds: 2.8, value: "over_4.5" },
    ],
  },
  corners: {
    label: "Total Corners",
    options: [
      { label: "Under 8.5", odds: 1.55, value: "under_8.5" },
      { label: "Over 8.5", odds: 2.45, value: "over_8.5" },
      { label: "Under 9.5", odds: 1.45, value: "under_9.5" },
      { label: "Over 9.5", odds: 2.65, value: "over_9.5" },
    ],
  },
  shots: {
    label: "Total Shots",
    options: [
      { label: "Under 12.5", odds: 1.5, value: "under_12.5" },
      { label: "Over 12.5", odds: 2.6, value: "over_12.5" },
      { label: "Under 15.5", odds: 1.4, value: "under_15.5" },
      { label: "Over 15.5", odds: 2.8, value: "over_15.5" },
    ],
  },
}

export default function MatchDetailsModal({ match, isOpen, onClose, onAddBet, selectedBets }: MatchDetailsModalProps) {
  if (!isOpen) return null

  const isSpecialBetSelected = (betType: string, value: string) => {
    return selectedBets.some(
      (bet) => bet.matchId === match.id && bet.betType === betType && bet.type === value
    )
  }

  const handleAddBet = (category: string, option: any) => {
    onAddBet({
      match: `${match.homeTeam} vs ${match.awayTeam}`,
      type: option.value,
      label: `${BET_OPTIONS[category as keyof typeof BET_OPTIONS].label}: ${option.label}`,
      odds: option.odds,
      matchId: match.id,
      betType: category,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 md:p-0">
      <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col bg-card">
        <div className="bg-card border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">
            {match.homeTeam} vs {match.awayTeam}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-auto">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 md:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Goals Section */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3">{BET_OPTIONS.goals.label}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {BET_OPTIONS.goals.options.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  onClick={() => handleAddBet("goals", option)}
                  className={`flex flex-col items-center h-auto py-3 transition-colors ${
                    isSpecialBetSelected("goals", option.value)
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-lg font-bold text-accent">{option.odds.toFixed(2)}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Cards Section */}
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">{BET_OPTIONS.cards.label}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {BET_OPTIONS.cards.options.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  onClick={() => handleAddBet("cards", option)}
                  className={`flex flex-col items-center h-auto py-3 transition-colors ${
                    isSpecialBetSelected("cards", option.value)
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-lg font-bold text-accent">{option.odds.toFixed(2)}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Corners Section */}
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">{BET_OPTIONS.corners.label}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {BET_OPTIONS.corners.options.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  onClick={() => handleAddBet("corners", option)}
                  className={`flex flex-col items-center h-auto py-3 transition-colors ${
                    isSpecialBetSelected("corners", option.value)
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-lg font-bold text-accent">{option.odds.toFixed(2)}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Shots Section */}
          <div className="border-t border-border pt-6">
            <h3 className="text-lg font-semibold text-foreground mb-3">{BET_OPTIONS.shots.label}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {BET_OPTIONS.shots.options.map((option) => (
                <Button
                  key={option.value}
                  variant="outline"
                  onClick={() => handleAddBet("shots", option)}
                  className={`flex flex-col items-center h-auto py-3 transition-colors ${
                    isSpecialBetSelected("shots", option.value)
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-lg font-bold text-accent">{option.odds.toFixed(2)}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border p-4 bg-muted/50 flex gap-2">
          <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
            Close
          </Button>
          <Button onClick={onClose} className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
            Done
          </Button>
        </div>
      </Card>
    </div>
  )
}

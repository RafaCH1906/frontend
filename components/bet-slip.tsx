"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft } from 'lucide-react'
import { useState } from "react"

interface Bet {
  id: number
  match: string
  type: "home" | "draw" | "away" | string
  odds: number
  matchId: number
  betType: "result" | "goals" | "cards" | "corners" | "shots"
  label?: string
}

interface BetSlipProps {
  bets: Bet[]
  onRemoveBet: (id: number) => void
  onToggleMobileView?: () => void
  showMobileToggle?: boolean
  hideHeader?: boolean
}

export default function BetSlip({ bets, onRemoveBet, onToggleMobileView, showMobileToggle, hideHeader }: BetSlipProps) {
  const [stake, setStake] = useState<string>("10")

  const handleQuickAmount = (amount: number) => {
    const currentStake = Number.parseFloat(stake) || 0
    setStake((currentStake + amount).toString())
  }

  const totalOdds = bets.length > 0 ? bets.reduce((acc, bet) => acc * bet.odds, 1) : 0
  const potentialWinnings = Number.parseFloat(stake) * totalOdds

  const getTypeLabel = (bet: Bet) => {
    if (bet.label) return bet.label

    switch (bet.type) {
      case "home":
        return "1 (Home Win)"
      case "draw":
        return "X (Draw)"
      case "away":
        return "2 (Away Win)"
      default:
        return bet.type
    }
  }

  const getCategoryBadge = (betType: string) => {
    switch (betType) {
      case "result":
        return (
          <span className="px-2 py-1 bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs rounded font-medium">
            Match Result
          </span>
        )
      case "goals":
        return (
          <span className="px-2 py-1 bg-green-500/20 text-green-600 dark:text-green-400 text-xs rounded font-medium">
            Goals
          </span>
        )
      case "cards":
        return (
          <span className="px-2 py-1 bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-xs rounded font-medium">
            Cards
          </span>
        )
      case "corners":
        return (
          <span className="px-2 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-400 text-xs rounded font-medium">
            Corners
          </span>
        )
      case "shots":
        return (
          <span className="px-2 py-1 bg-orange-500/20 text-orange-600 dark:text-orange-400 text-xs rounded font-medium">
            Shots
          </span>
        )
      default:
        return null
    }
  }

  return (
    <Card className="sticky top-24 h-[calc(100vh-104px)] flex flex-col bg-card overflow-hidden md:sticky md:top-24">
      {!hideHeader && (
        <div className="p-4 border-b border-border flex-shrink-0 flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">My Bets</h3>
        </div>
      )}

      {bets.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground text-sm">No bets selected yet</p>
          <p className="text-xs text-muted-foreground mt-2">Select odds from matches to add bets</p>
        </div>
      ) : (
        <div className="overflow-y-auto flex-1 flex flex-col">
          {/* Bets list - scrollable with rest of content */}
          <div className="p-4 space-y-2">
            {bets.map((bet) => (
              <div key={bet.id} className="flex items-start justify-between bg-muted/50 p-2 rounded gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">{getCategoryBadge(bet.betType)}</div>
                  <p className="text-xs text-muted-foreground truncate">{bet.match}</p>
                  <p className="text-sm font-semibold text-foreground">
                    {getTypeLabel(bet)} @ {bet.odds.toFixed(2)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveBet(bet.id)}
                  className="p-1 h-auto hover:bg-destructive hover:text-destructive-foreground flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4 bg-card space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Stake (Soles)</label>
              <input
                type="number"
                value={stake}
                onChange={(e) => setStake(e.target.value)}
                className="w-full px-3 py-2 bg-input border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Enter amount"
              />

              <div className="grid grid-cols-4 gap-2">
                {[5, 20, 50, 100].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickAmount(amount)}
                    className="text-xs font-semibold hover:bg-accent hover:text-accent-foreground border-border"
                  >
                    +{amount}
                  </Button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-muted/50 rounded p-3 space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Total Odds:</span>
                <span className="font-bold text-foreground">{totalOdds.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Stake:</span>
                <span className="font-semibold text-foreground">S/ {Number.parseFloat(stake || "0").toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between items-center">
                <span className="font-semibold text-foreground">Potential Win:</span>
                <span className="text-lg font-bold text-accent">S/ {potentialWinnings.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Bet Button */}
            <Button
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold py-2"
              disabled={bets.length === 0 || Number.parseFloat(stake) <= 0}
            >
              Place Bet
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}

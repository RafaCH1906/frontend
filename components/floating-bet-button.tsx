"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react'
import BetSlip from "./bet-slip"

interface FloatingBetButtonProps {
  bets: any[]
  onRemoveBet: (id: number) => void
  totalOdds: number
}

export default function FloatingBetButton({ bets, onRemoveBet, totalOdds }: FloatingBetButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (bets.length === 0) return null

  return (
    <>
      {/* Floating Action Button - visible only on mobile */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:hidden w-20 h-20 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg flex flex-col items-center justify-center z-40 transition-all duration-200 active:scale-95"
      >
        <div className="text-xs font-bold">{bets.length}</div>
        <div className="text-sm font-bold">{totalOdds.toFixed(2)}</div>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Bet Slip Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex items-end">
          <div className="w-full bg-card rounded-t-2xl shadow-2xl max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between flex-shrink-0">
              <h3 className="text-lg font-bold text-foreground">My Bets</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="p-1 h-auto"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              <BetSlip 
                bets={bets} 
                onRemoveBet={onRemoveBet}
                showMobileToggle={false}
                hideHeader={true}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

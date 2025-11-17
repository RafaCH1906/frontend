"use client"

import { useState } from "react"
import Header from "@/components/header"
import BettingContent from "@/components/betting-content"
import BetSlip from "@/components/bet-slip"
import AuthModal from "@/components/auth-modal"
import FloatingBetButton from "@/components/floating-bet-button"

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const [selectedBets, setSelectedBets] = useState<any[]>([])
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [showBetSlip, setShowBetSlip] = useState(false)

  const handleToggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
    if (theme === "light") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const handleAuthOpen = (mode: "login" | "register") => {
    setAuthMode(mode)
    setIsAuthOpen(true)
  }

  const handleAddBet = (bet: any) => {
    setSelectedBets([...selectedBets, { ...bet, id: Date.now() }])
  }

  const handleRemoveBet = (id: number) => {
    setSelectedBets(selectedBets.filter((bet) => bet.id !== id))
  }

  // Calculate total odds for the floating button
  const totalOdds = selectedBets.length > 0 ? selectedBets.reduce((acc, bet) => acc * bet.odds, 1) : 0

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header
          onLoginClick={() => handleAuthOpen("login")}
          onRegisterClick={() => handleAuthOpen("register")}
          onThemeToggle={handleToggleTheme}
          currentTheme={theme}
        />

        {/* Desktop always shows side-by-side, mobile shows matches with FAB */}
        <div className="flex flex-1 gap-4 p-4 md:gap-6 md:p-6 max-w-7xl w-full mx-auto">
          <div className="flex-1 min-w-0">
            <BettingContent onAddBet={handleAddBet} selectedBets={selectedBets} />
          </div>

          {/* Bet Slip - visible only on desktop */}
          <div className="hidden md:block w-80 lg:w-96">
            <BetSlip 
              bets={selectedBets} 
              onRemoveBet={handleRemoveBet}
            />
          </div>
        </div>

        {/* Floating Bet Button - visible only on mobile */}
        <FloatingBetButton 
          bets={selectedBets}
          onRemoveBet={handleRemoveBet}
          totalOdds={totalOdds}
        />

        {/* Auth Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          mode={authMode}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      </div>
    </div>
  )
}

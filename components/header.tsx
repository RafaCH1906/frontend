"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onLoginClick: () => void
  onRegisterClick: () => void
  onThemeToggle: () => void
  currentTheme: "light" | "dark"
}

export default function Header({ onLoginClick, onRegisterClick, onThemeToggle, currentTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              Q
            </div>
            <span className="text-2xl font-bold text-foreground hidden md:inline">QORIBET</span>
            <span className="text-2xl font-bold text-foreground md:hidden">QB</span>
          </div>

          {/* Center - Tagline */}
          <div className="hidden sm:block text-center">
            <p className="text-sm font-medium text-muted-foreground">Football Betting in Soles</p>
          </div>

          {/* Right Side - Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="sm" onClick={onThemeToggle} className="p-2">
              {currentTheme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>

            <Button variant="outline" size="sm" onClick={onLoginClick} className="text-xs md:text-sm bg-transparent">
              Login
            </Button>




            <Button
              size="sm"
              onClick={onRegisterClick}
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs md:text-sm"
            >
              Register
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

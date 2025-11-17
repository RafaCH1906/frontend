"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  mode: "login" | "register"
  onSwitchMode: (mode: "login" | "register") => void
}

export default function AuthModal({ isOpen, onClose, mode, onSwitchMode }: AuthModalProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send data to your backend
    alert(`${mode === "login" ? "Logging in" : "Registering"} as ${email}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-md bg-card">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">{mode === "login" ? "Welcome Back" : "Join QORIBET"}</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="p-1 h-auto">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="••••••••"
                required
              />
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="••••••••"
                  required
                />
              </div>
            )}

            {mode === "login" && (
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-foreground">Remember me</span>
                </label>
                <button type="button" className="text-accent hover:text-accent/80">
                  Forgot password?
                </button>
              </div>
            )}

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold py-2">
              {mode === "login" ? "Login" : "Create Account"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-border text-center text-sm">
            {mode === "login" ? (
              <span className="text-muted-foreground">
                Don't have an account?{" "}
                <button
                  onClick={() => onSwitchMode("register")}
                  className="text-accent font-semibold hover:text-accent/80"
                >
                  Sign up
                </button>
              </span>
            ) : (
              <span className="text-muted-foreground">
                Already have an account?{" "}
                <button
                  onClick={() => onSwitchMode("login")}
                  className="text-accent font-semibold hover:text-accent/80"
                >
                  Login
                </button>
              </span>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}

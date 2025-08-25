"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, Zap } from "lucide-react"
import { useSound } from "@/components/sound-provider"

interface AdminLoginProps {
  onLogin: () => void
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const { playClick, playSuccess, playError } = useSound()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    playClick()

    if (loginData.email && loginData.password) {
      onLogin()
      playSuccess()
    } else {
      playError()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-4 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>

      <Card className="w-full max-w-md lg:max-w-lg glass-card animate-scale-in border border-cyan-500/30">
        <CardHeader className="text-center space-y-4 lg:space-y-6 p-6 lg:p-8">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-xl animate-pulse-glow"></div>
              <div className="relative glass-card p-4 lg:p-6 rounded-full border border-cyan-500/30">
                <Lock className="h-8 w-8 lg:h-10 lg:w-10 text-cyan-400" />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center mb-4 lg:mb-6">
              <Zap className="h-6 w-6 lg:h-8 lg:w-8 text-cyan-400 mr-2 lg:mr-3 animate-pulse-glow" />
              <span className="text-lg lg:text-xl xl:text-2xl font-bold glow-text tracking-wide">TRILLION GAMES</span>
            </div>
            <CardTitle className="text-2xl lg:text-3xl xl:text-4xl font-black glow-text mb-3 lg:mb-4">
              ADMIN PORTAL
            </CardTitle>
            <CardDescription className="text-gray-400 text-base lg:text-lg xl:text-xl font-light">
              Enter your credentials to access the control center
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="p-6 lg:p-8">
          <form onSubmit={handleLogin} className="space-y-6 lg:space-y-8">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300 font-semibold text-sm lg:text-base">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className="glass-card border-gray-600 focus:border-cyan-500 focus:ring-cyan-500/20 text-white placeholder:text-gray-500 h-12 lg:h-14 text-sm lg:text-base"
                placeholder="admin@trilliongames.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300 font-semibold text-sm lg:text-base">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="glass-card border-gray-600 focus:border-cyan-500 focus:ring-cyan-500/20 text-white placeholder:text-gray-500 h-12 lg:h-14 text-sm lg:text-base"
                placeholder="••••••••"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full neon-button py-4 lg:py-6 text-base lg:text-xl font-black tracking-wide"
            >
              <Lock className="mr-2 lg:mr-3 h-5 w-5 lg:h-6 lg:w-6" />
              ACCESS DASHBOARD
            </Button>
          </form>

          <div className="mt-6 lg:mt-8 text-center">
            <p className="text-xs lg:text-sm text-gray-500 font-light">
              Secure admin access for Trillion Games management
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

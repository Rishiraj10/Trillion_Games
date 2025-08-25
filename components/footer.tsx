"use client"

import type React from "react"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Zap, Twitter, Github, MessageSquare, Mail, MapPin, Phone } from "lucide-react"
import { useState } from "react"
import { useSound } from "@/components/sound-provider"

export function Footer() {
  const [email, setEmail] = useState("")
  const { playClick, playSuccess } = useSound()

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    playSuccess()
    setEmail("")
    // Handle newsletter subscription
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background/95 backdrop-blur-md border-t border-border/50 mt-12 sm:mt-16 lg:mt-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="space-y-3 sm:space-y-4">
            <Link href="/" className="flex items-center space-x-1.5 sm:space-x-2">
              <Zap className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-primary" />
              <span className="text-base sm:text-lg lg:text-xl font-bold glow-text">Trillion Games</span>
            </Link>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Crafting the future of gaming, one pixel at a time. Experience cutting-edge indie games that push the
              boundaries of imagination.
            </p>
            <div className="flex space-x-2 sm:space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-primary transition-colors h-8 w-8 sm:h-9 sm:w-9"
                onClick={playClick}
              >
                <Twitter className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-primary transition-colors h-8 w-8 sm:h-9 sm:w-9"
                onClick={playClick}
              >
                <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hover:text-primary transition-colors h-8 w-8 sm:h-9 sm:w-9"
                onClick={playClick}
              >
                <MessageSquare className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-primary">Quick Links</h3>
            <nav className="flex flex-col space-y-1.5 sm:space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/games", label: "Games" },
                { href: "/blog", label: "Blog" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors text-xs sm:text-sm"
                  onClick={playClick}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-primary">Contact</h3>
            <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>hello@trilliongames.com</span>
              </div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-primary">Stay Updated</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Get the latest news about our games and development updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-1.5 sm:space-y-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-xs sm:text-sm"
                required
              />
              <Button type="submit" size="sm" className="w-full" onClick={playClick}>
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <Separator className="my-6 sm:my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
          <p className="text-xs sm:text-sm text-muted-foreground">
            © {currentYear} Trillion Games. All rights reserved.
          </p>
          <div className="flex space-x-4 sm:space-x-6 text-xs sm:text-sm text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors" onClick={playClick}>
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors" onClick={playClick}>
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary transition-colors" onClick={playClick}>
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

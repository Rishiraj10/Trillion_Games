"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Zap } from "lucide-react"
import { useSound } from "@/components/sound-provider"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { playClick, playHover } = useSound()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/games", label: "Games" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 butter-smooth ${
        scrolled ? "glass-card border-b border-cyan-400/30" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex justify-between items-center h-12 sm:h-14 md:h-16 lg:h-18 xl:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1.5 sm:space-x-2 group butter-hover" onClick={playClick}>
            <div className="relative">
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 text-cyan-400 group-hover:scale-110 butter-smooth animate-pulse-glow" />
              <div className="absolute inset-0 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 bg-cyan-400/20 rounded-full blur-lg group-hover:bg-cyan-300/40 butter-smooth"></div>
            </div>
            <span className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl font-black glow-text group-hover:scale-105 butter-smooth">
              TRILLION GAMES
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4 xl:space-x-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-gray-300 hover:text-cyan-400 butter-smooth font-medium text-xs lg:text-sm xl:text-base group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={playClick}
                onMouseEnter={playHover}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full butter-smooth rounded-full"></span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                playClick()
                setIsOpen(!isOpen)
              }}
              className="text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 butter-hover h-8 w-8 sm:h-9 sm:w-9"
            >
              {isOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 glass-card rounded-xl mt-2 border border-cyan-400/20">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2.5 text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 butter-smooth rounded-lg font-medium animate-slide-up text-sm"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => {
                    playClick()
                    setIsOpen(false)
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

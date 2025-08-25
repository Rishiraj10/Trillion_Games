"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Download,
  ExternalLink,
  Calendar,
  MessageSquare,
  Play,
  Star,
  Zap,
  Sparkles,
  Gamepad2,
} from "lucide-react"
import { useSound } from "@/components/sound-provider"
import { useData } from "@/contexts/data-context"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const { playClick, playHover } = useSound()
  const { games, blogPosts } = useData()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Get featured games (first 3)
  const featuredGames = games.slice(0, 3)

  // Get latest blog posts (first 3)
  const latestPosts = blogPosts
    .filter((post) => post.status === "Published")
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .slice(0, 3)

  return (
    <>
      <Navbar />
      <main className="pt-12 sm:pt-14 md:pt-16 lg:pt-18 xl:pt-20">
        <div className="min-h-screen overflow-hidden">
          {/* Floating Particles */}
          <div className="fixed inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${10 + Math.random() * 10}s`,
                }}
              />
            ))}
          </div>

          {/* Mouse Follower */}
          <div
            className="fixed pointer-events-none z-10 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full opacity-20 blur-3xl butter-smooth"
            style={{
              left: mousePosition.x - 96,
              top: mousePosition.y - 96,
              background: "radial-gradient(circle, rgba(0,245,255,0.3) 0%, rgba(147,51,234,0.2) 50%, transparent 100%)",
            }}
          />

          {/* Hero Section */}
          <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40 px-3 sm:px-4 lg:px-6 cyber-grid min-h-screen flex items-center">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>

            {/* Floating Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-20 left-10 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-cyan-400 rounded-full animate-glow-pulse-slow float-slow"></div>
              <div
                className="absolute top-40 right-20 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-400 rounded-full animate-glow-pulse-slow float-medium"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute bottom-40 left-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full animate-glow-pulse-slow float-fast"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute bottom-20 right-1/3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-300 rounded-full animate-glow-pulse-slow float-slow"
                style={{ animationDelay: "3s" }}
              ></div>
              <Gamepad2
                className="absolute top-1/4 left-1/4 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 text-cyan-400/30 float-medium"
                style={{ animationDelay: "0.5s" }}
              />
              <Sparkles
                className="absolute top-1/3 right-1/4 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 text-purple-400/30 float-fast"
                style={{ animationDelay: "1.5s" }}
              />
              <Zap
                className="absolute bottom-1/3 left-1/3 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-blue-400/30 float-slow"
                style={{ animationDelay: "2.5s" }}
              />
            </div>

            <div className="relative max-w-7xl mx-auto text-center">
              <div className="mb-6 sm:mb-8 md:mb-10 lg:mb-12 animate-scale-in-bounce">
                <div className="inline-flex items-center px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full ultra-glass border mega-glow-border mb-4 sm:mb-6 md:mb-8 animate-border-glow">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 lg:h-6 lg:w-6 cyber-text mr-2 sm:mr-3 animate-rotate-in" />
                  <span className="text-xs sm:text-sm md:text-base lg:text-lg cyber-text font-bold tracking-wide">
                    NEXT-GEN INDIE GAMING STUDIO
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black mb-4 sm:mb-6 md:mb-8 lg:mb-12 animate-fade-in leading-none">
                <span className="glow-text block">TRILLION</span>
                <span className="text-white/90 block animate-fade-in" style={{ animationDelay: "0.5s" }}>
                  GAMES
                </span>
              </h1>

              <p
                className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-300 mb-6 sm:mb-8 md:mb-10 lg:mb-16 max-w-4xl mx-auto leading-relaxed animate-fade-in font-light px-4"
                style={{ animationDelay: "1s" }}
              >
                Crafting the <span className="glow-text font-bold">future of gaming</span>, one pixel at a time.
                <br className="hidden sm:block" />
                Experience cutting-edge indie games that push the boundaries of imagination.
              </p>

              <div
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-8 justify-center items-center animate-fade-in px-4"
                style={{ animationDelay: "1.5s" }}
              >
                <Button
                  asChild
                  size="lg"
                  className="neon-button px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg h-auto group font-bold tracking-wide w-full sm:w-auto"
                  onClick={playClick}
                  onMouseEnter={playHover}
                >
                  <Link href="/games" className="flex items-center justify-center">
                    <Play className="mr-2 lg:mr-3 h-4 w-4 lg:h-5 lg:w-5 group-hover:scale-125 butter-smooth" />
                    EXPLORE GAMES
                    <ArrowRight className="ml-2 lg:ml-3 h-4 w-4 lg:h-5 lg:w-5 group-hover:translate-x-1 butter-smooth" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="neon-button-purple px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg h-auto group font-bold tracking-wide bg-transparent w-full sm:w-auto"
                  onClick={playClick}
                  onMouseEnter={playHover}
                >
                  <Link href="/blog" className="flex items-center justify-center">
                    <MessageSquare className="mr-2 lg:mr-3 h-4 w-4 lg:h-5 lg:w-5 group-hover:scale-125 butter-smooth" />
                    DEV BLOG
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Featured Games */}
          <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-3 sm:px-4 lg:px-6 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
            <div className="max-w-7xl mx-auto relative">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 sm:mb-16 lg:mb-20 gap-6 lg:gap-8">
                <div className="animate-slide-in-left">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black glow-text mb-3 sm:mb-4 lg:mb-6">
                    FEATURED GAMES
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-400 max-w-3xl font-light">
                    Discover our latest creations that redefine gaming experiences
                  </p>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="butter-button group animate-slide-in-right bg-transparent font-bold text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4"
                  style={{ animationDelay: "0.3s" }}
                >
                  <Link href="/games" className="flex items-center">
                    VIEW ALL GAMES
                    <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:translate-x-2 butter-smooth" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                {featuredGames.map((game, index) => (
                  <Card
                    key={game.id}
                    className="ultra-glass-hover group animate-scale-in-bounce overflow-hidden border-0 mega-glow-border"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardHeader className="p-0 relative">
                      <div className="relative overflow-hidden">
                        <Image
                          src={game.coverImage || "/placeholder.svg"}
                          alt={game.title}
                          width={400}
                          height={300}
                          className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-125 butter-smooth"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <Badge
                          className={`absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 ${
                            game.status === "Released"
                              ? "bg-green-500/30 text-green-300 border-green-400/50"
                              : game.status === "Early Access"
                                ? "bg-yellow-500/30 text-yellow-300 border-yellow-400/50"
                                : "bg-blue-500/30 text-blue-300 border-blue-400/50"
                          } ultra-glass text-xs sm:text-sm px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 font-bold animate-glow-pulse-slow`}
                        >
                          {game.status}
                        </Badge>
                        <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-3 sm:left-4 md:left-6 flex items-center space-x-0.5 sm:space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-yellow-400 fill-current animate-glow-pulse-slow"
                              style={{ animationDelay: `${i * 0.1}s` }}
                            />
                          ))}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6 md:p-8">
                      <CardTitle className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-2 sm:mb-3 md:mb-4 group-hover:text-cyan-400 butter-smooth font-black">
                        {game.title}
                      </CardTitle>
                      <CardDescription className="text-gray-400 mb-4 sm:mb-6 md:mb-8 line-clamp-2 text-sm sm:text-base md:text-lg leading-relaxed">
                        {game.description}
                      </CardDescription>
                      <div className="flex gap-2 sm:gap-3 md:gap-4">
                        <Button
                          size="sm"
                          className="flex-1 butter-button group font-bold text-xs sm:text-sm"
                          onClick={playClick}
                        >
                          <Download className="mr-1.5 sm:mr-2 md:mr-3 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 group-hover:scale-125 butter-smooth" />
                          DOWNLOAD
                        </Button>
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="border-gray-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 bg-transparent butter-hover p-2 sm:p-2.5"
                        >
                          <Link href={`/games/${game.slug}`}>
                            <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Latest Blog */}
          <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-3 sm:px-4 lg:px-6 relative">
            <div className="absolute inset-0 cyber-grid opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
            <div className="max-w-7xl mx-auto relative">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 sm:mb-16 lg:mb-20 gap-6 lg:gap-8">
                <div className="animate-slide-in-left">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black neon-text mb-3 sm:mb-4 lg:mb-6">
                    LATEST UPDATES
                  </h2>
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-400 max-w-3xl font-light">
                    Stay informed with our development journey and game updates
                  </p>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="butter-button-purple group animate-slide-in-right bg-transparent font-bold text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4"
                  style={{ animationDelay: "0.3s" }}
                >
                  <Link href="/blog" className="flex items-center">
                    ALL UPDATES
                    <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:translate-x-2 butter-smooth" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
                {latestPosts.map((post, index) => (
                  <Card
                    key={post.id}
                    className="ultra-glass-hover group animate-scale-in-bounce border-0 mega-glow-border-purple"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardHeader className="p-4 sm:p-5 md:p-6">
                      <div className="flex justify-between items-start mb-3 sm:mb-4 md:mb-6">
                        <Badge
                          variant="secondary"
                          className={`${
                            post.category === "Dev Blog"
                              ? "bg-cyan-500/30 text-cyan-300 border-cyan-400/50"
                              : "bg-purple-500/30 text-purple-300 border-purple-400/50"
                          } ultra-glass text-xs sm:text-sm px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 font-bold animate-glow-pulse-slow`}
                        >
                          {post.category}
                        </Badge>
                        <span className="text-xs sm:text-sm text-gray-400 flex items-center">
                          <Calendar className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                          {new Date(post.publishDate).toLocaleDateString()}
                        </span>
                      </div>
                      <CardTitle className="text-base sm:text-lg md:text-xl lg:text-2xl group-hover:text-purple-400 butter-smooth leading-tight font-black">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
                      <CardDescription className="text-gray-400 mb-4 sm:mb-6 md:mb-8 line-clamp-3 text-sm sm:text-base md:text-lg leading-relaxed">
                        {post.excerpt}
                      </CardDescription>
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="p-0 h-auto text-purple-400 hover:text-purple-300 group font-bold text-sm sm:text-base md:text-lg"
                      >
                        <Link href={`/blog/${post.slug}`} className="flex items-center">
                          READ MORE
                          <ArrowRight className="ml-2 sm:ml-3 h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 group-hover:translate-x-2 butter-smooth" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 sm:py-24 md:py-32 lg:py-40 px-3 sm:px-4 lg:px-6 relative">
            <div className="absolute inset-0 cyber-grid opacity-30"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10"></div>

            <div className="max-w-6xl mx-auto text-center relative">
              <div className="animate-fade-in-up">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black mb-6 sm:mb-8 md:mb-10 lg:mb-12">
                  <span className="ultra-glow-text">READY TO JOIN</span>
                  <br />
                  <span className="text-white">OUR JOURNEY?</span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-gray-300 mb-8 sm:mb-10 md:mb-12 lg:mb-16 max-w-4xl mx-auto leading-relaxed font-light px-4">
                  Be part of the future of gaming. Connect with us and stay updated on our latest projects and
                  innovations.
                </p>
              </div>

              <div
                className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 justify-center items-center animate-bounce-in px-4"
                style={{ animationDelay: "0.5s" }}
              >
                <Button
                  asChild
                  size="lg"
                  className="butter-button-purple px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 text-base sm:text-lg lg:text-xl h-auto group font-bold tracking-wide w-full sm:w-auto"
                  onClick={playClick}
                >
                  <Link href="/contact" className="flex items-center justify-center">
                    <MessageSquare className="mr-2 sm:mr-3 lg:mr-4 h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 group-hover:scale-125 butter-smooth" />
                    GET IN TOUCH
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="butter-button px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 text-base sm:text-lg lg:text-xl h-auto group font-bold tracking-wide bg-transparent w-full sm:w-auto"
                  onClick={playClick}
                >
                  <Link href="#" target="_blank" className="flex items-center justify-center">
                    <MessageSquare className="mr-2 sm:mr-3 lg:mr-4 h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 group-hover:scale-125 butter-smooth" />
                    JOIN DISCORD
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

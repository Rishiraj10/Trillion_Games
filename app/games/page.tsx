"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import Image from "next/image"
import { Download, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function GamesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [genreFilter, setGenreFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)

  const games = [
    {
      id: 1,
      title: "Neon Nexus",
      description: "Cyberpunk action-adventure in a dystopian future",
      image: "/placeholder.svg?height=300&width=400",
      status: "Released",
      genre: "Action",
      version: null,
      slug: "neon-nexus",
    },
    {
      id: 2,
      title: "Quantum Drift",
      description: "Physics-based puzzle platformer across dimensions",
      image: "/placeholder.svg?height=300&width=400",
      status: "Early Access",
      genre: "Puzzle",
      version: null,
      slug: "quantum-drift",
    },
    {
      id: 3,
      title: "Stellar Forge",
      description: "Space exploration and base building simulator",
      image: "/placeholder.svg?height=300&width=400",
      status: "Coming Soon",
      genre: "Simulation",
      version: null,
      slug: "stellar-forge",
    },
    {
      id: 4,
      title: "Cyber Runner",
      description: "Fast-paced endless runner with cyberpunk aesthetics",
      image: "/placeholder.svg?height=300&width=400",
      status: "Patch Notes",
      genre: "Action",
      version: "v2.1",
      slug: "cyber-runner",
    },
    {
      id: 5,
      title: "Mind Maze",
      description: "Psychological horror puzzle game",
      image: "/placeholder.svg?height=300&width=400",
      status: "Released",
      genre: "Horror",
      version: null,
      slug: "mind-maze",
    },
    {
      id: 6,
      title: "Galaxy Wars",
      description: "Strategic space combat simulator",
      image: "/placeholder.svg?height=300&width=400",
      status: "Beta",
      genre: "Strategy",
      version: null,
      slug: "galaxy-wars",
    },
  ]

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = genreFilter === "all" || game.genre.toLowerCase() === genreFilter.toLowerCase()
    const matchesStatus = statusFilter === "all" || game.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesGenre && matchesStatus
  })

  const gamesPerPage = 6
  const totalPages = Math.ceil(filteredGames.length / gamesPerPage)
  const startIndex = (currentPage - 1) * gamesPerPage
  const paginatedGames = filteredGames.slice(startIndex, startIndex + gamesPerPage)

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <div className="min-h-screen py-8 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 ultra-glow-text text-center">Our Games</h1>

            {/* Search and Filters */}
            <div className="mb-8 space-y-4 md:space-y-0 md:flex md:gap-4 md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search games..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 ultra-glass border-gray-700 focus:border-cyan-500"
                />
              </div>
              <Select value={genreFilter} onValueChange={setGenreFilter}>
                <SelectTrigger className="w-full md:w-48 ultra-glass border-gray-700">
                  <SelectValue placeholder="Filter by Genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  <SelectItem value="action">Action</SelectItem>
                  <SelectItem value="puzzle">Puzzle</SelectItem>
                  <SelectItem value="simulation">Simulation</SelectItem>
                  <SelectItem value="horror">Horror</SelectItem>
                  <SelectItem value="strategy">Strategy</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48 ultra-glass border-gray-700">
                  <SelectValue placeholder="Filter by Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="released">Released</SelectItem>
                  <SelectItem value="early access">Early Access</SelectItem>
                  <SelectItem value="coming soon">Coming Soon</SelectItem>
                  <SelectItem value="patch notes">Patch Notes</SelectItem>
                  <SelectItem value="beta">Beta</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Games Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {paginatedGames.map((game) => (
                <Card key={game.id} className="ultra-glass-hover border-0 mega-glow-border group">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <Image
                        src={game.image || "/placeholder.svg"}
                        alt={game.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover group-hover:scale-105 butter-smooth"
                      />
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Badge
                          className={`${
                            game.status === "Released"
                              ? "bg-green-500/20 text-green-400"
                              : game.status === "Early Access"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : game.status === "Coming Soon"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : game.status === "Patch Notes"
                                    ? "bg-purple-500/20 text-purple-400"
                                    : "bg-orange-500/20 text-orange-400"
                          }`}
                        >
                          {game.status}
                        </Badge>
                        {game.version && (
                          <Badge variant="secondary" className="bg-gray-700/80 text-gray-300">
                            {game.version}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-xl mb-2">{game.title}</CardTitle>
                    <CardDescription className="text-gray-400 mb-4">{game.description}</CardDescription>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 butter-button">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/games/${game.slug}`}>Read More</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="border-gray-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className={currentPage === page ? "bg-cyan-500/20" : "border-gray-700"}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="border-gray-700"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

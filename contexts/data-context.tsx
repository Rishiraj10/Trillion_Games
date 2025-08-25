"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

interface Game {
  id: string
  title: string
  description: string
  status: "Released" | "Early Access" | "Coming Soon" | "Beta" | "Patch Notes"
  genre: string
  version?: string
  coverImage: string
  bannerImage: string
  downloadUrl: string
  systemRequirements: {
    minimum: Record<string, string>
    recommended: Record<string, string>
  }
  features: string[]
  screenshots: string[]
  createdAt: string
  updatedAt: string
  slug: string
}

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: "Dev Blog" | "Patch Notes"
  status: "Draft" | "Published" | "Scheduled"
  author: string
  bannerImage: string
  tags: string[]
  publishDate: string
  createdAt: string
  updatedAt: string
}

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  email: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
  }
  joinDate: string
  isActive: boolean
}

interface DataContextType {
  games: Game[]
  blogPosts: BlogPost[]
  teamMembers: TeamMember[]
  addGame: (game: Omit<Game, "id" | "createdAt" | "updatedAt">) => void
  updateGame: (id: string, game: Partial<Game>) => void
  deleteGame: (id: string) => void
  addBlogPost: (post: Omit<BlogPost, "id" | "createdAt" | "updatedAt">) => void
  updateBlogPost: (id: string, post: Partial<BlogPost>) => void
  deleteBlogPost: (id: string) => void
  addTeamMember: (member: Omit<TeamMember, "id">) => void
  updateTeamMember: (id: string, member: Partial<TeamMember>) => void
  deleteTeamMember: (id: string) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [games, setGames] = useState<Game[]>([
    {
      id: "1",
      title: "Neon Nexus",
      description: "Cyberpunk action-adventure in a dystopian future where technology and humanity collide",
      status: "Released",
      genre: "Action",
      coverImage: "/placeholder.svg?height=300&width=400",
      bannerImage: "/placeholder.svg?height=400&width=800",
      downloadUrl: "https://example.com/download/neon-nexus",
      systemRequirements: {
        minimum: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-8400 / AMD Ryzen 5 2600",
          memory: "8 GB RAM",
          graphics: "GTX 1060 6GB / RX 580 8GB",
          storage: "25 GB available space",
        },
        recommended: {
          os: "Windows 11 64-bit",
          processor: "Intel i7-10700K / AMD Ryzen 7 3700X",
          memory: "16 GB RAM",
          graphics: "RTX 3070 / RX 6700 XT",
          storage: "25 GB SSD space",
        },
      },
      features: [
        "Stunning cyberpunk visuals with ray-traced reflections",
        "Deep narrative with multiple branching storylines",
        "Advanced combat system with cybernetic enhancements",
        "Explore a massive open world filled with secrets",
        "Original soundtrack by renowned electronic artists",
      ],
      screenshots: [
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
      ],
      createdAt: "2024-01-01",
      updatedAt: "2024-01-15",
      slug: "neon-nexus",
    },
    {
      id: "2",
      title: "Quantum Drift",
      description: "Physics-based puzzle platformer across dimensions",
      status: "Early Access",
      genre: "Puzzle",
      coverImage: "/placeholder.svg?height=300&width=400",
      bannerImage: "/placeholder.svg?height=400&width=800",
      downloadUrl: "https://example.com/download/quantum-drift",
      systemRequirements: {
        minimum: {
          os: "Windows 10 64-bit",
          processor: "Intel i3-8100 / AMD Ryzen 3 2200G",
          memory: "4 GB RAM",
          graphics: "GTX 1050 / RX 560",
          storage: "15 GB available space",
        },
        recommended: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-10400 / AMD Ryzen 5 3600",
          memory: "8 GB RAM",
          graphics: "GTX 1660 / RX 5500 XT",
          storage: "15 GB SSD space",
        },
      },
      features: [
        "Mind-bending physics puzzles",
        "Multiple dimensions to explore",
        "Innovative portal mechanics",
        "Beautiful minimalist art style",
        "Relaxing ambient soundtrack",
      ],
      screenshots: ["/placeholder.svg?height=300&width=500", "/placeholder.svg?height=300&width=500"],
      createdAt: "2024-01-02",
      updatedAt: "2024-01-10",
      slug: "quantum-drift",
    },
    {
      id: "3",
      title: "Stellar Forge",
      description: "Space exploration and base building simulator",
      status: "Coming Soon",
      genre: "Simulation",
      coverImage: "/placeholder.svg?height=300&width=400",
      bannerImage: "/placeholder.svg?height=400&width=800",
      downloadUrl: "",
      systemRequirements: {
        minimum: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-9400 / AMD Ryzen 5 3400G",
          memory: "8 GB RAM",
          graphics: "GTX 1060 / RX 580",
          storage: "30 GB available space",
        },
        recommended: {
          os: "Windows 11 64-bit",
          processor: "Intel i7-11700 / AMD Ryzen 7 5700X",
          memory: "16 GB RAM",
          graphics: "RTX 3060 / RX 6600 XT",
          storage: "30 GB SSD space",
        },
      },
      features: [
        "Vast procedurally generated universe",
        "Complex base building system",
        "Resource management and trading",
        "Multiplayer cooperation",
        "Dynamic weather and day/night cycles",
      ],
      screenshots: [
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
      ],
      createdAt: "2024-01-03",
      updatedAt: "2024-01-05",
      slug: "stellar-forge",
    },
  ])

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "Behind the Scenes: Creating Neon Nexus",
      slug: "creating-neon-nexus",
      excerpt:
        "Dive into our development process and the challenges we faced while creating our cyberpunk masterpiece.",
      content: `# Behind the Scenes: Creating Neon Nexus

## The Vision
When we first conceived Neon Nexus, we wanted to create something that would push the boundaries of what indie games could achieve...`,
      category: "Dev Blog",
      status: "Published",
      author: "Alex Chen",
      bannerImage: "/placeholder.svg?height=400&width=800",
      tags: ["development", "cyberpunk", "indie"],
      publishDate: "2024-01-15",
      createdAt: "2024-01-10",
      updatedAt: "2024-01-15",
    },
    {
      id: "2",
      title: "Quantum Drift v1.2 Patch Notes",
      slug: "quantum-drift-v12",
      excerpt: "New levels, bug fixes, and performance improvements for our physics-based puzzle platformer.",
      content: `# Quantum Drift v1.2 Patch Notes

## New Features
- Added 5 new challenging levels
- Introduced new portal mechanics...`,
      category: "Patch Notes",
      status: "Published",
      author: "Sarah Kim",
      bannerImage: "/placeholder.svg?height=400&width=800",
      tags: ["patch", "quantum-drift", "update"],
      publishDate: "2024-01-10",
      createdAt: "2024-01-08",
      updatedAt: "2024-01-10",
    },
  ])

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "Alex Chen",
      role: "Founder & Lead Developer",
      bio: "10+ years in game development, former AAA studio veteran with a passion for innovative gameplay mechanics.",
      image: "/placeholder.svg?height=200&width=200",
      email: "alex@trilliongames.com",
      social: {
        twitter: "https://twitter.com/alexchen",
        linkedin: "https://linkedin.com/in/alexchen",
        github: "https://github.com/alexchen",
      },
      joinDate: "2020-01-01",
      isActive: true,
    },
    {
      id: "2",
      name: "Sarah Kim",
      role: "Art Director",
      bio: "Award-winning digital artist specializing in cyberpunk aesthetics and futuristic environments.",
      image: "/placeholder.svg?height=200&width=200",
      email: "sarah@trilliongames.com",
      social: {
        twitter: "https://twitter.com/sarahkim",
        linkedin: "https://linkedin.com/in/sarahkim",
      },
      joinDate: "2020-03-15",
      isActive: true,
    },
    {
      id: "3",
      name: "Marcus Rodriguez",
      role: "Game Designer",
      bio: "Narrative designer with a passion for immersive storytelling and character development.",
      image: "/placeholder.svg?height=200&width=200",
      email: "marcus@trilliongames.com",
      social: {
        linkedin: "https://linkedin.com/in/marcusrodriguez",
      },
      joinDate: "2020-06-01",
      isActive: true,
    },
    {
      id: "4",
      name: "Emma Thompson",
      role: "Audio Engineer",
      bio: "Electronic music producer and sound design specialist creating immersive audio experiences.",
      image: "/placeholder.svg?height=200&width=200",
      email: "emma@trilliongames.com",
      social: {
        twitter: "https://twitter.com/emmathompson",
      },
      joinDate: "2021-02-01",
      isActive: true,
    },
  ])

  // Game management functions
  const addGame = (gameData: Omit<Game, "id" | "createdAt" | "updatedAt">) => {
    const newGame: Game = {
      ...gameData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }
    setGames((prev) => [...prev, newGame])
  }

  const updateGame = (id: string, gameData: Partial<Game>) => {
    setGames((prev) =>
      prev.map((game) =>
        game.id === id ? { ...game, ...gameData, updatedAt: new Date().toISOString().split("T")[0] } : game,
      ),
    )
  }

  const deleteGame = (id: string) => {
    setGames((prev) => prev.filter((game) => game.id !== id))
  }

  // Blog post management functions
  const addBlogPost = (postData: Omit<BlogPost, "id" | "createdAt" | "updatedAt">) => {
    const newPost: BlogPost = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }
    setBlogPosts((prev) => [...prev, newPost])
  }

  const updateBlogPost = (id: string, postData: Partial<BlogPost>) => {
    setBlogPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, ...postData, updatedAt: new Date().toISOString().split("T")[0] } : post,
      ),
    )
  }

  const deleteBlogPost = (id: string) => {
    setBlogPosts((prev) => prev.filter((post) => post.id !== id))
  }

  // Team member management functions
  const addTeamMember = (memberData: Omit<TeamMember, "id">) => {
    const newMember: TeamMember = {
      ...memberData,
      id: Date.now().toString(),
    }
    setTeamMembers((prev) => [...prev, newMember])
  }

  const updateTeamMember = (id: string, memberData: Partial<TeamMember>) => {
    setTeamMembers((prev) => prev.map((member) => (member.id === id ? { ...member, ...memberData } : member)))
  }

  const deleteTeamMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((member) => member.id !== id))
  }

  return (
    <DataContext.Provider
      value={{
        games,
        blogPosts,
        teamMembers,
        addGame,
        updateGame,
        deleteGame,
        addBlogPost,
        updateBlogPost,
        deleteBlogPost,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}

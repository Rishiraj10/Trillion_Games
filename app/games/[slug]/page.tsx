import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, Play, Star } from "lucide-react"

export default function GameDetailPage({ params }: { params: { slug: string } }) {
  // In a real app, you'd fetch this data based on the slug
  const game = {
    title: "Neon Nexus",
    status: "Released",
    version: "v1.0",
    bannerImage: "/placeholder.svg?height=400&width=800",
    description:
      "Immerse yourself in the neon-soaked streets of Neo Tokyo in this cyberpunk action-adventure. Navigate through a dystopian future where technology and humanity collide.",
    features: [
      "Stunning cyberpunk visuals with ray-traced reflections",
      "Deep narrative with multiple branching storylines",
      "Advanced combat system with cybernetic enhancements",
      "Explore a massive open world filled with secrets",
      "Original soundtrack by renowned electronic artists",
    ],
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
    screenshots: [
      "/placeholder.svg?height=300&width=500",
      "/placeholder.svg?height=300&width=500",
      "/placeholder.svg?height=300&width=500",
      "/placeholder.svg?height=300&width=500",
    ],
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/games">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Games
          </Link>
        </Button>

        {/* Banner Image */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image
            src={game.bannerImage || "/placeholder.svg"}
            alt={game.title}
            width={800}
            height={400}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h1 className="text-3xl md:text-5xl font-bold glow-text mb-2">{game.title}</h1>
            <div className="flex items-center gap-4">
              <Badge className="bg-green-500/20 text-green-400">{game.status}</Badge>
              {game.version && (
                <Badge variant="secondary" className="bg-gray-700/80 text-gray-300">
                  {game.version}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Game Info and Download */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4 glow-text">About This Game</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">{game.description}</p>

            <h3 className="text-xl font-bold mb-4 text-cyan-400">Key Features</h3>
            <ul className="space-y-2 mb-8">
              {game.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Star className="h-5 w-5 text-cyan-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
              <div className="flex gap-3 mb-4">
                <Button size="lg" className="flex-1 glow-border bg-cyan-500/20 hover:bg-cyan-500/30">
                  <Download className="mr-2 h-5 w-5" />
                  Download
                </Button>
                <Button variant="outline" size="lg" className="border-purple-500/50 bg-transparent">
                  <Play className="h-5 w-5" />
                </Button>
              </div>
              <div className="text-sm text-gray-400 space-y-1">
                <p>Free to Play</p>
                <p>Last Updated: Jan 15, 2024</p>
                <p>Size: 25 GB</p>
              </div>
            </div>

            <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
              <h3 className="font-bold mb-4 text-cyan-400">System Requirements</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Minimum:</h4>
                  <div className="text-sm text-gray-400 space-y-1">
                    <p>
                      <strong>OS:</strong> {game.systemRequirements.minimum.os}
                    </p>
                    <p>
                      <strong>Processor:</strong> {game.systemRequirements.minimum.processor}
                    </p>
                    <p>
                      <strong>Memory:</strong> {game.systemRequirements.minimum.memory}
                    </p>
                    <p>
                      <strong>Graphics:</strong> {game.systemRequirements.minimum.graphics}
                    </p>
                    <p>
                      <strong>Storage:</strong> {game.systemRequirements.minimum.storage}
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Recommended:</h4>
                  <div className="text-sm text-gray-400 space-y-1">
                    <p>
                      <strong>OS:</strong> {game.systemRequirements.recommended.os}
                    </p>
                    <p>
                      <strong>Processor:</strong> {game.systemRequirements.recommended.processor}
                    </p>
                    <p>
                      <strong>Memory:</strong> {game.systemRequirements.recommended.memory}
                    </p>
                    <p>
                      <strong>Graphics:</strong> {game.systemRequirements.recommended.graphics}
                    </p>
                    <p>
                      <strong>Storage:</strong> {game.systemRequirements.recommended.storage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshots */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 glow-text">Screenshots</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {game.screenshots.map((screenshot, index) => (
              <div key={index} className="relative rounded-lg overflow-hidden group">
                <Image
                  src={screenshot || "/placeholder.svg"}
                  alt={`Screenshot ${index + 1}`}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

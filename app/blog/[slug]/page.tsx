import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, User } from "lucide-react"

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  // In a real app, you'd fetch this data based on the slug
  const post = {
    title: "Behind the Scenes: Creating Neon Nexus",
    category: "Dev Blog",
    date: "2024-01-15",
    author: "Alex Chen",
    bannerImage: "/placeholder.svg?height=400&width=800",
    content: `
      <h2>The Vision</h2>
      <p>When we first conceived Neon Nexus, we wanted to create something that would push the boundaries of what indie games could achieve. The cyberpunk genre has always fascinated us, and we saw an opportunity to bring our unique vision to life.</p>
      
      <img src="/placeholder.svg?height=300&width=600" alt="Concept Art" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin: 20px 0;" />
      
      <h2>Technical Challenges</h2>
      <p>Developing Neon Nexus presented numerous technical challenges. The neon-lit environments required careful optimization to maintain performance while delivering the visual impact we desired.</p>
      
      <pre><code>// Example of our lighting system
      function calculateNeonGlow(intensity, color) {
        return {
          bloom: intensity * 2.5,
          emission: color.multiply(intensity),
          falloff: Math.pow(intensity, 0.8)
        }
      }</code></pre>
      
      <h2>Art Direction</h2>
      <p>Our art team spent months perfecting the visual style. Every neon sign, every reflection, every shadow was carefully crafted to immerse players in our dystopian world.</p>
      
      <h2>What's Next</h2>
      <p>With Neon Nexus now released, we're already working on our next project. Stay tuned for more updates from the Trillion Games team!</p>
    `,
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>

        {/* Banner Image */}
        <div className="relative mb-8 rounded-lg overflow-hidden">
          <Image
            src={post.bannerImage || "/placeholder.svg"}
            alt={post.title}
            width={800}
            height={400}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        {/* Post Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
              {post.category}
            </Badge>
            <span className="text-gray-400 flex items-center">
              <Calendar className="mr-1 h-4 w-4" />
              {new Date(post.date).toLocaleDateString()}
            </span>
            <span className="text-gray-400 flex items-center">
              <User className="mr-1 h-4 w-4" />
              {post.author}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold glow-text mb-4">{post.title}</h1>
        </div>

        {/* Post Content */}
        <div
          className="prose prose-invert prose-cyan max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{
            color: "#e5e7eb",
            lineHeight: "1.7",
          }}
        />

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex justify-between items-center">
            <Button asChild variant="outline" className="border-gray-700 bg-transparent">
              <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Posts
              </Link>
            </Button>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                Previous
              </Button>
              <Button variant="ghost" size="sm">
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

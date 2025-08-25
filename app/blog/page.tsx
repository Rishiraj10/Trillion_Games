"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { Search, Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTab, setActiveTab] = useState("all")

  const blogPosts = [
    {
      id: 1,
      title: "Behind the Scenes: Creating Neon Nexus",
      excerpt:
        "Dive into our development process and the challenges we faced while creating our cyberpunk masterpiece. From concept art to final release.",
      category: "Dev Blog",
      date: "2024-01-15",
      slug: "creating-neon-nexus",
    },
    {
      id: 2,
      title: "Quantum Drift v1.2 Patch Notes",
      excerpt:
        "New levels, bug fixes, and performance improvements. This update brings significant enhancements to the physics engine.",
      category: "Patch Notes",
      date: "2024-01-10",
      slug: "quantum-drift-v12",
    },
    {
      id: 3,
      title: "The Future of Indie Gaming",
      excerpt:
        "Our thoughts on where the industry is heading and how small studios can compete with AAA titles in the modern gaming landscape.",
      category: "Dev Blog",
      date: "2024-01-05",
      slug: "future-indie-gaming",
    },
    {
      id: 4,
      title: "Stellar Forge Development Update",
      excerpt:
        "Progress report on our upcoming space exploration game. New screenshots and gameplay mechanics revealed.",
      category: "Dev Blog",
      date: "2024-01-01",
      slug: "stellar-forge-update",
    },
    {
      id: 5,
      title: "Cyber Runner v2.1 Patch Notes",
      excerpt:
        "Performance optimizations, new power-ups, and improved visual effects. The cyberpunk runner gets even better.",
      category: "Patch Notes",
      date: "2023-12-28",
      slug: "cyber-runner-v21",
    },
    {
      id: 6,
      title: "Year in Review: 2023",
      excerpt:
        "Looking back at our achievements, challenges, and lessons learned throughout 2023. Thank you to our amazing community.",
      category: "Dev Blog",
      date: "2023-12-25",
      slug: "year-review-2023",
    },
  ]

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "dev-blog" && post.category === "Dev Blog") ||
      (activeTab === "patch-notes" && post.category === "Patch Notes")
    return matchesSearch && matchesTab
  })

  const postsPerPage = 6
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage)

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 glow-text text-center">Blog & Updates</h1>

          {/* Search */}
          <div className="mb-8">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-900/50 border-gray-700 focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-3 bg-gray-900/50">
              <TabsTrigger value="all">All Posts</TabsTrigger>
              <TabsTrigger value="dev-blog">Dev Blog</TabsTrigger>
              <TabsTrigger value="patch-notes">Patch Notes</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-8">
              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8">
                {paginatedPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="bg-gray-900/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 group"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge
                          variant="secondary"
                          className={`${
                            post.category === "Dev Blog"
                              ? "bg-cyan-500/20 text-cyan-400"
                              : "bg-purple-500/20 text-purple-400"
                          }`}
                        >
                          {post.category}
                        </Badge>
                        <span className="text-sm text-gray-400 flex items-center">
                          <Calendar className="mr-1 h-3 w-3" />
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                      </div>
                      <CardTitle className="text-lg group-hover:text-cyan-400 transition-colors">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-400 mb-4">{post.excerpt}</CardDescription>
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="p-0 h-auto text-cyan-400 hover:text-cyan-300"
                      >
                        <Link href={`/blog/${post.slug}`}>Read More →</Link>
                      </Button>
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
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </>
  )
}

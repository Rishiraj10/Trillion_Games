"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, Eye, Save, FileText, Code } from "lucide-react"
import { useSound } from "@/components/sound-provider"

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

export function BlogManagement() {
  const { playClick, playSuccess, playError } = useSound()
  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "Behind the Scenes: Creating Neon Nexus",
      slug: "creating-neon-nexus",
      excerpt: "Dive into our development process and the challenges we faced...",
      content: `# Behind the Scenes: Creating Neon Nexus

## The Vision
When we first conceived Neon Nexus, we wanted to create something that would push the boundaries of what indie games could achieve...

## Technical Challenges
Developing Neon Nexus presented numerous technical challenges...`,
      category: "Dev Blog",
      status: "Published",
      author: "Alex Chen",
      bannerImage: "/placeholder.svg?height=400&width=800",
      tags: ["development", "cyberpunk", "indie"],
      publishDate: "2024-01-15",
      createdAt: "2024-01-10",
      updatedAt: "2024-01-15",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [formData, setFormData] = useState<Partial<BlogPost>>({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "Dev Blog",
    status: "Draft",
    author: "",
    bannerImage: "",
    tags: [],
    publishDate: "",
  })

  const handleAddPost = () => {
    playClick()
    setEditingPost(null)
    setFormData({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "Dev Blog",
      status: "Draft",
      author: "",
      bannerImage: "",
      tags: [],
      publishDate: new Date().toISOString().split("T")[0],
    })
    setIsDialogOpen(true)
  }

  const handleEditPost = (post: BlogPost) => {
    playClick()
    setEditingPost(post)
    setFormData(post)
    setIsDialogOpen(true)
  }

  const handleDeletePost = (postId: string) => {
    playError()
    if (confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((post) => post.id !== postId))
      playSuccess()
    }
  }

  const handleSavePost = () => {
    playClick()
    if (!formData.title || !formData.content) {
      playError()
      return
    }

    const slug =
      formData.slug ||
      formData
        .title!.toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, "")

    const postData: BlogPost = {
      id: editingPost?.id || Date.now().toString(),
      title: formData.title!,
      slug,
      excerpt: formData.excerpt!,
      content: formData.content!,
      category: formData.category as BlogPost["category"],
      status: formData.status as BlogPost["status"],
      author: formData.author!,
      bannerImage: formData.bannerImage!,
      tags: formData.tags!,
      publishDate: formData.publishDate!,
      createdAt: editingPost?.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }

    if (editingPost) {
      setPosts(posts.map((post) => (post.id === editingPost.id ? postData : post)))
    } else {
      setPosts([...posts, postData])
    }

    playSuccess()
    setIsDialogOpen(false)
  }

  const generateSlug = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "")
    setFormData({ ...formData, slug })
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl text-primary">Blog Management</CardTitle>
            <CardDescription>Manage your blog posts and patch notes</CardDescription>
          </div>
          <Button onClick={handleAddPost} className="animate-pulse-glow">
            <Plus className="mr-2 h-4 w-4" />
            Add Post
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all" onClick={playClick}>
              All Posts
            </TabsTrigger>
            <TabsTrigger value="dev-blog" onClick={playClick}>
              Dev Blog
            </TabsTrigger>
            <TabsTrigger value="patch-notes" onClick={playClick}>
              Patch Notes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Publish Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts.map((post) => (
                    <TableRow key={post.id} className="animate-slide-up cursor-pointer" onClick={playClick}>
                      <TableCell className="font-medium">{post.title}</TableCell>
                      <TableCell>
                        <Badge variant={post.category === "Dev Blog" ? "default" : "secondary"}>{post.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            post.status === "Published" ? "default" : post.status === "Draft" ? "secondary" : "outline"
                          }
                        >
                          {post.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{post.author}</TableCell>
                      <TableCell>{post.publishDate}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              playClick()
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEditPost(post)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeletePost(post.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="dev-blog">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Publish Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts
                    .filter((post) => post.category === "Dev Blog")
                    .map((post) => (
                      <TableRow key={post.id} className="cursor-pointer" onClick={playClick}>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              post.status === "Published"
                                ? "default"
                                : post.status === "Draft"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {post.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{post.author}</TableCell>
                        <TableCell>{post.publishDate}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                playClick()
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleEditPost(post)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeletePost(post.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="patch-notes">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Publish Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {posts
                    .filter((post) => post.category === "Patch Notes")
                    .map((post) => (
                      <TableRow key={post.id} className="cursor-pointer" onClick={playClick}>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              post.status === "Published"
                                ? "default"
                                : post.status === "Draft"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {post.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{post.author}</TableCell>
                        <TableCell>{post.publishDate}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                playClick()
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleEditPost(post)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeletePost(post.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>

        {/* Add/Edit Post Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                {editingPost ? "Edit Post" : "Create New Post"}
              </DialogTitle>
              <DialogDescription>
                {editingPost ? "Update blog post information" : "Create a new blog post or patch notes"}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title || ""}
                    onChange={(e) => {
                      setFormData({ ...formData, title: e.target.value })
                      if (!editingPost) generateSlug(e.target.value)
                    }}
                    placeholder="Post title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug</Label>
                  <Input
                    id="slug"
                    value={formData.slug || ""}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="post-slug"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value as BlogPost["category"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dev Blog">Dev Blog</SelectItem>
                      <SelectItem value="Patch Notes">Patch Notes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as BlogPost["status"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="publishDate">Publish Date</Label>
                  <Input
                    id="publishDate"
                    type="date"
                    value={formData.publishDate || ""}
                    onChange={(e) => setFormData({ ...formData, publishDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={formData.author || ""}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Author name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bannerImage">Banner Image URL</Label>
                  <Input
                    id="bannerImage"
                    value={formData.bannerImage || ""}
                    onChange={(e) => setFormData({ ...formData, bannerImage: e.target.value })}
                    placeholder="https://example.com/banner.jpg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt || ""}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  placeholder="Brief description of the post"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags?.join(", ") || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tags: e.target.value.split(",").map((tag) => tag.trim()),
                    })
                  }
                  placeholder="development, cyberpunk, indie"
                />
              </div>

              {/* Content Editor */}
              <div className="space-y-2">
                <Label htmlFor="content" className="flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Content (Markdown)
                </Label>
                <Textarea
                  id="content"
                  value={formData.content || ""}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Write your post content in Markdown..."
                  rows={15}
                  className="font-mono text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSavePost}>
                <Save className="mr-2 h-4 w-4" />
                {editingPost ? "Update Post" : "Create Post"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

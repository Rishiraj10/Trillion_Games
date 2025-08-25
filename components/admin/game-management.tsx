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
import { Plus, Edit, Trash2, Eye, Save, X } from "lucide-react"
import { useSound } from "@/components/sound-provider"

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
}

export function GameManagement() {
  const { playClick, playSuccess, playError } = useSound()
  const [games, setGames] = useState<Game[]>([
    {
      id: "1",
      title: "Neon Nexus",
      description: "Cyberpunk action-adventure in a dystopian future",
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
        "Stunning cyberpunk visuals",
        "Deep narrative with multiple storylines",
        "Advanced combat system",
        "Massive open world",
        "Original soundtrack",
      ],
      screenshots: [
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
        "/placeholder.svg?height=300&width=500",
      ],
      createdAt: "2024-01-01",
      updatedAt: "2024-01-15",
    },
  ])

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [formData, setFormData] = useState<Partial<Game>>({
    title: "",
    description: "",
    status: "Coming Soon",
    genre: "",
    version: "",
    coverImage: "",
    bannerImage: "",
    downloadUrl: "",
    features: [],
    screenshots: [],
    systemRequirements: {
      minimum: {
        os: "",
        processor: "",
        memory: "",
        graphics: "",
        storage: "",
      },
      recommended: {
        os: "",
        processor: "",
        memory: "",
        graphics: "",
        storage: "",
      },
    },
  })

  const handleAddGame = () => {
    playClick()
    setEditingGame(null)
    setFormData({
      title: "",
      description: "",
      status: "Coming Soon",
      genre: "",
      version: "",
      coverImage: "",
      bannerImage: "",
      downloadUrl: "",
      features: [],
      screenshots: [],
      systemRequirements: {
        minimum: { os: "", processor: "", memory: "", graphics: "", storage: "" },
        recommended: { os: "", processor: "", memory: "", graphics: "", storage: "" },
      },
    })
    setIsDialogOpen(true)
  }

  const handleEditGame = (game: Game) => {
    playClick()
    setEditingGame(game)
    setFormData(game)
    setIsDialogOpen(true)
  }

  const handleDeleteGame = (gameId: string) => {
    playError()
    if (confirm("Are you sure you want to delete this game?")) {
      setGames(games.filter((game) => game.id !== gameId))
      playSuccess()
    }
  }

  const handleSaveGame = () => {
    playClick()
    if (!formData.title || !formData.description) {
      playError()
      return
    }

    const gameData: Game = {
      id: editingGame?.id || Date.now().toString(),
      title: formData.title!,
      description: formData.description!,
      status: formData.status as Game["status"],
      genre: formData.genre!,
      version: formData.version,
      coverImage: formData.coverImage!,
      bannerImage: formData.bannerImage!,
      downloadUrl: formData.downloadUrl!,
      systemRequirements: formData.systemRequirements!,
      features: formData.features!,
      screenshots: formData.screenshots!,
      createdAt: editingGame?.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }

    if (editingGame) {
      setGames(games.map((game) => (game.id === editingGame.id ? gameData : game)))
    } else {
      setGames([...games, gameData])
    }

    playSuccess()
    setIsDialogOpen(false)
  }

  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...(formData.features || []), ""],
    })
  }

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...(formData.features || [])]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features?.filter((_, i) => i !== index) || [],
    })
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl text-primary">Game Management</CardTitle>
            <CardDescription>Manage your game library and content</CardDescription>
          </div>
          <Button onClick={handleAddGame} className="animate-pulse-glow">
            <Plus className="mr-2 h-4 w-4" />
            Add Game
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {games.map((game) => (
                <TableRow key={game.id} className="animate-slide-up cursor-pointer" onClick={playClick}>
                  <TableCell className="font-medium">{game.title}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        game.status === "Released"
                          ? "default"
                          : game.status === "Early Access"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {game.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{game.genre}</TableCell>
                  <TableCell>{game.updatedAt}</TableCell>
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
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          playClick()
                          handleEditGame(game)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          playClick()
                          handleDeleteGame(game.id)
                        }}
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

        {/* Add/Edit Game Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <DialogHeader>
              <DialogTitle>{editingGame ? "Edit Game" : "Add New Game"}</DialogTitle>
              <DialogDescription>
                {editingGame ? "Update game information" : "Create a new game entry"}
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
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Game title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="genre">Genre</Label>
                  <Input
                    id="genre"
                    value={formData.genre || ""}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                    placeholder="Action, RPG, Puzzle, etc."
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value as Game["status"] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Coming Soon">Coming Soon</SelectItem>
                      <SelectItem value="Beta">Beta</SelectItem>
                      <SelectItem value="Early Access">Early Access</SelectItem>
                      <SelectItem value="Released">Released</SelectItem>
                      <SelectItem value="Patch Notes">Patch Notes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="version">Version (Optional)</Label>
                  <Input
                    id="version"
                    value={formData.version || ""}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    placeholder="v1.0, v2.1, etc."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Game description"
                  rows={3}
                />
              </div>

              {/* Images and Download */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="coverImage">Cover Image URL</Label>
                  <Input
                    id="coverImage"
                    value={formData.coverImage || ""}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    placeholder="https://example.com/cover.jpg"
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
                <Label htmlFor="downloadUrl">Download URL</Label>
                <Input
                  id="downloadUrl"
                  value={formData.downloadUrl || ""}
                  onChange={(e) => setFormData({ ...formData, downloadUrl: e.target.value })}
                  placeholder="https://example.com/download"
                />
              </div>

              {/* Features */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>Features</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Feature
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.features?.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder="Feature description"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFeature(index)}
                        className="text-destructive"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Requirements */}
              <div className="space-y-4">
                <Label className="text-lg">System Requirements</Label>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Minimum Requirements</Label>
                    {Object.entries(formData.systemRequirements?.minimum || {}).map(([key, value]) => (
                      <div key={key} className="space-y-1">
                        <Label htmlFor={`min-${key}`} className="text-xs capitalize">
                          {key}
                        </Label>
                        <Input
                          id={`min-${key}`}
                          value={value}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              systemRequirements: {
                                ...formData.systemRequirements!,
                                minimum: {
                                  ...formData.systemRequirements!.minimum,
                                  [key]: e.target.value,
                                },
                              },
                            })
                          }
                          placeholder={`Minimum ${key}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Recommended Requirements</Label>
                    {Object.entries(formData.systemRequirements?.recommended || {}).map(([key, value]) => (
                      <div key={key} className="space-y-1">
                        <Label htmlFor={`rec-${key}`} className="text-xs capitalize">
                          {key}
                        </Label>
                        <Input
                          id={`rec-${key}`}
                          value={value}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              systemRequirements: {
                                ...formData.systemRequirements!,
                                recommended: {
                                  ...formData.systemRequirements!.recommended,
                                  [key]: e.target.value,
                                },
                              },
                            })
                          }
                          placeholder={`Recommended ${key}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveGame}>
                <Save className="mr-2 h-4 w-4" />
                {editingGame ? "Update Game" : "Create Game"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

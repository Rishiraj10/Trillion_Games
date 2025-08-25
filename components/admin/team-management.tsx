"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Plus, Edit, Trash2, Eye, Save, Users, Github, Linkedin, Twitter } from "lucide-react"
import { useSound } from "@/components/sound-provider"
import { useData } from "@/contexts/data-context"
import Image from "next/image"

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

export function TeamManagement() {
  const { playClick, playSuccess, playError } = useSound()
  const { teamMembers, addTeamMember, updateTeamMember, deleteTeamMember } = useData()

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [formData, setFormData] = useState<Partial<TeamMember>>({
    name: "",
    role: "",
    bio: "",
    image: "",
    email: "",
    social: {
      twitter: "",
      linkedin: "",
      github: "",
    },
    joinDate: "",
    isActive: true,
  })

  const handleAddMember = () => {
    playClick()
    setEditingMember(null)
    setFormData({
      name: "",
      role: "",
      bio: "",
      image: "",
      email: "",
      social: {
        twitter: "",
        linkedin: "",
        github: "",
      },
      joinDate: new Date().toISOString().split("T")[0],
      isActive: true,
    })
    setIsDialogOpen(true)
  }

  const handleEditMember = (member: TeamMember) => {
    playClick()
    setEditingMember(member)
    setFormData(member)
    setIsDialogOpen(true)
  }

  const handleDeleteMember = (memberId: string) => {
    playError()
    if (confirm("Are you sure you want to delete this team member?")) {
      deleteTeamMember(memberId)
      playSuccess()
    }
  }

  const handleSaveMember = () => {
    playClick()
    if (!formData.name || !formData.role || !formData.email) {
      playError()
      return
    }

    const memberData = {
      name: formData.name!,
      role: formData.role!,
      bio: formData.bio!,
      image: formData.image!,
      email: formData.email!,
      social: formData.social!,
      joinDate: formData.joinDate!,
      isActive: formData.isActive!,
    }

    if (editingMember) {
      updateTeamMember(editingMember.id, memberData)
    } else {
      addTeamMember(memberData)
    }

    playSuccess()
    setIsDialogOpen(false)
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl text-primary flex items-center">
              <Users className="mr-2 h-6 w-6" />
              Team Management
            </CardTitle>
            <CardDescription>Manage your team members and their information</CardDescription>
          </div>
          <Button onClick={handleAddMember} className="neon-button">
            <Plus className="mr-2 h-4 w-4" />
            Add Team Member
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-gray-700/50">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700/50">
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow
                  key={member.id}
                  className="animate-slide-up border-gray-700/50 cursor-pointer"
                  onClick={playClick}
                >
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          width={40}
                          height={40}
                          className="rounded-full object-cover border-2 border-cyan-500/30"
                        />
                        {member.isActive && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-black"></div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-white">{member.name}</div>
                        <div className="text-sm text-gray-400 line-clamp-1">{member.bio}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-purple-500/30 text-purple-400">
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-300">{member.email}</TableCell>
                  <TableCell className="text-gray-400">{member.joinDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={member.isActive ? "default" : "secondary"}
                      className={
                        member.isActive
                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                          : "bg-gray-500/20 text-gray-400 border-gray-500/30"
                      }
                    >
                      {member.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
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
                          handleEditMember(member)
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteMember(member.id)}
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

        {/* Add/Edit Team Member Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in glass-card">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                {editingMember ? "Edit Team Member" : "Add New Team Member"}
              </DialogTitle>
              <DialogDescription>
                {editingMember ? "Update team member information" : "Add a new member to your team"}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="glass-card border-gray-600 focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={formData.role || ""}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="Lead Developer"
                    className="glass-card border-gray-600 focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@trilliongames.com"
                    className="glass-card border-gray-600 focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joinDate">Join Date</Label>
                  <Input
                    id="joinDate"
                    type="date"
                    value={formData.joinDate || ""}
                    onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                    className="glass-card border-gray-600 focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Profile Image URL</Label>
                <Input
                  id="image"
                  value={formData.image || ""}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://example.com/profile.jpg"
                  className="glass-card border-gray-600 focus:border-cyan-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio || ""}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Brief description about the team member..."
                  rows={3}
                  className="glass-card border-gray-600 focus:border-cyan-500"
                />
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <Label className="text-lg">Social Links</Label>
                <div className="grid gap-4">
                  <div className="flex items-center space-x-3">
                    <Twitter className="h-5 w-5 text-blue-400" />
                    <Input
                      value={formData.social?.twitter || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          social: { ...formData.social, twitter: e.target.value },
                        })
                      }
                      placeholder="https://twitter.com/username"
                      className="glass-card border-gray-600 focus:border-cyan-500"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <Linkedin className="h-5 w-5 text-blue-600" />
                    <Input
                      value={formData.social?.linkedin || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          social: { ...formData.social, linkedin: e.target.value },
                        })
                      }
                      placeholder="https://linkedin.com/in/username"
                      className="glass-card border-gray-600 focus:border-cyan-500"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <Github className="h-5 w-5 text-gray-400" />
                    <Input
                      value={formData.social?.github || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          social: { ...formData.social, github: e.target.value },
                        })
                      }
                      placeholder="https://github.com/username"
                      className="glass-card border-gray-600 focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center space-x-3">
                <Switch
                  id="isActive"
                  checked={formData.isActive || false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive" className="text-sm">
                  Active team member
                </Label>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveMember} className="neon-button">
                <Save className="mr-2 h-4 w-4" />
                {editingMember ? "Update Member" : "Add Member"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

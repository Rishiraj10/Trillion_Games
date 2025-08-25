"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, Trash2, Reply, Mail, Archive } from "lucide-react"
import { useSound } from "@/components/sound-provider"

interface Message {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: "Unread" | "Read" | "Replied" | "Archived"
  priority: "Low" | "Medium" | "High"
  category: "General" | "Bug Report" | "Feature Request" | "Partnership" | "Support"
  date: string
  reply?: string
  replyDate?: string
}

export function MessageManagement() {
  const { playClick, playSuccess, playError } = useSound()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      subject: "Game Feedback",
      message:
        "I really enjoyed playing Neon Nexus! The graphics are amazing and the gameplay is smooth. However, I noticed a small bug in level 3 where the character gets stuck near the neon sign. Keep up the great work!",
      status: "Unread",
      priority: "Medium",
      category: "Bug Report",
      date: "2024-01-15",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      subject: "Partnership Inquiry",
      message:
        "Hello, I represent a gaming content creation company and we're interested in featuring your games on our platform. Would you be open to discussing a potential partnership?",
      status: "Read",
      priority: "High",
      category: "Partnership",
      date: "2024-01-14",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@example.com",
      subject: "Feature Request",
      message:
        "Would it be possible to add a colorblind-friendly mode to Quantum Drift? I have difficulty distinguishing some of the puzzle elements. Thanks for considering!",
      status: "Replied",
      priority: "Medium",
      category: "Feature Request",
      date: "2024-01-13",
      reply:
        "Thank you for the suggestion! We're working on accessibility improvements and will include colorblind-friendly options in the next update.",
      replyDate: "2024-01-14",
    },
  ])

  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false)
  const [replyText, setReplyText] = useState("")

  const handleViewMessage = (message: Message) => {
    playClick()
    setSelectedMessage(message)
    setIsViewDialogOpen(true)

    // Mark as read if unread
    if (message.status === "Unread") {
      setMessages(messages.map((m) => (m.id === message.id ? { ...m, status: "Read" as const } : m)))
    }
  }

  const handleReplyMessage = (message: Message) => {
    playClick()
    setSelectedMessage(message)
    setReplyText("")
    setIsReplyDialogOpen(true)
  }

  const handleSendReply = () => {
    if (!selectedMessage || !replyText.trim()) {
      playError()
      return
    }

    setMessages(
      messages.map((m) =>
        m.id === selectedMessage.id
          ? {
              ...m,
              status: "Replied" as const,
              reply: replyText,
              replyDate: new Date().toISOString().split("T")[0],
            }
          : m,
      ),
    )

    playSuccess()
    setIsReplyDialogOpen(false)
    setReplyText("")
  }

  const handleDeleteMessage = (messageId: string) => {
    playError()
    if (confirm("Are you sure you want to delete this message?")) {
      setMessages(messages.filter((m) => m.id !== messageId))
      playSuccess()
    }
  }

  const handleArchiveMessage = (messageId: string) => {
    playClick()
    setMessages(messages.map((m) => (m.id === messageId ? { ...m, status: "Archived" as const } : m)))
    playSuccess()
  }

  const getStatusColor = (status: Message["status"]) => {
    switch (status) {
      case "Unread":
        return "destructive"
      case "Read":
        return "secondary"
      case "Replied":
        return "default"
      case "Archived":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getPriorityColor = (priority: Message["priority"]) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "secondary"
    }
  }

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl text-primary">Message Management</CardTitle>
            <CardDescription>Manage customer inquiries and feedback</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-sm">
              {messages.filter((m) => m.status === "Unread").length} Unread
            </Badge>
            <Badge variant="outline" className="text-sm">
              {messages.length} Total
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All Messages</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="replied">Replied</TabsTrigger>
            <TabsTrigger value="archived">Archived</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((message) => (
                    <TableRow key={message.id} className="animate-slide-up">
                      <TableCell>
                        <div>
                          <div className="font-medium">{message.name}</div>
                          <div className="text-sm text-muted-foreground">{message.email}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{message.subject}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{message.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityColor(message.priority)}>{message.priority}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(message.status)}>{message.status}</Badge>
                      </TableCell>
                      <TableCell>{message.date}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button variant="ghost" size="sm" onClick={() => handleViewMessage(message)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleReplyMessage(message)}>
                            <Reply className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleArchiveMessage(message.id)}>
                            <Archive className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteMessage(message.id)}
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

          <TabsContent value="unread">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages
                    .filter((message) => message.status === "Unread")
                    .map((message) => (
                      <TableRow key={message.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{message.name}</div>
                            <div className="text-sm text-muted-foreground">{message.email}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{message.subject}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{message.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPriorityColor(message.priority)}>{message.priority}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(message.status)}>{message.status}</Badge>
                        </TableCell>
                        <TableCell>{message.date}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewMessage(message)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleReplyMessage(message)}>
                              <Reply className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="replied">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Reply Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages
                    .filter((message) => message.status === "Replied")
                    .map((message) => (
                      <TableRow key={message.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{message.name}</div>
                            <div className="text-sm text-muted-foreground">{message.email}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{message.subject}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{message.category}</Badge>
                        </TableCell>
                        <TableCell>{message.replyDate}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewMessage(message)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="archived">
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages
                    .filter((message) => message.status === "Archived")
                    .map((message) => (
                      <TableRow key={message.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{message.name}</div>
                            <div className="text-sm text-muted-foreground">{message.email}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{message.subject}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{message.category}</Badge>
                        </TableCell>
                        <TableCell>{message.date}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="sm" onClick={() => handleViewMessage(message)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteMessage(message.id)}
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

        {/* View Message Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl animate-scale-in">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                {selectedMessage?.subject}
              </DialogTitle>
              <DialogDescription>
                From: {selectedMessage?.name} ({selectedMessage?.email})
              </DialogDescription>
            </DialogHeader>

            {selectedMessage && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Badge variant="outline">{selectedMessage.category}</Badge>
                  <Badge variant={getPriorityColor(selectedMessage.priority)}>{selectedMessage.priority}</Badge>
                  <Badge variant={getStatusColor(selectedMessage.status)}>{selectedMessage.status}</Badge>
                </div>

                <div className="space-y-2">
                  <Label>Message:</Label>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>
                </div>

                {selectedMessage.reply && (
                  <div className="space-y-2">
                    <Label>Your Reply ({selectedMessage.replyDate}):</Label>
                    <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                      <p className="whitespace-pre-wrap">{selectedMessage.reply}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                    Close
                  </Button>
                  <Button
                    onClick={() => {
                      setIsViewDialogOpen(false)
                      handleReplyMessage(selectedMessage)
                    }}
                  >
                    <Reply className="mr-2 h-4 w-4" />
                    Reply
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Reply Dialog */}
        <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
          <DialogContent className="max-w-2xl animate-scale-in">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Reply className="h-5 w-5" />
                Reply to: {selectedMessage?.subject}
              </DialogTitle>
              <DialogDescription>
                Replying to: {selectedMessage?.name} ({selectedMessage?.email})
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Original Message:</Label>
                <div className="p-3 bg-muted rounded text-sm max-h-32 overflow-y-auto">
                  <p className="whitespace-pre-wrap">{selectedMessage?.message}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reply">Your Reply:</Label>
                <Textarea
                  id="reply"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply here..."
                  rows={6}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsReplyDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSendReply}>
                  <Mail className="mr-2 h-4 w-4" />
                  Send Reply
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

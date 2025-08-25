"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, MapPin, Phone, Twitter, Github, MessageSquare } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [newsletter, setNewsletter] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log("Newsletter subscription:", newsletter)
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 glow-text">Get In Touch</h1>
            <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
              Have a question, suggestion, or just want to say hello? We'd love to hear from you. Reach out and let's
              start a conversation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div>
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-xl lg:text-2xl glow-text">Send us a Message</CardTitle>
                  <CardDescription className="text-gray-400">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-gray-300">
                        Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1 bg-gray-800/50 border-gray-600 focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-300">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-1 bg-gray-800/50 border-gray-600 focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-gray-300">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-1 bg-gray-800/50 border-gray-600 focus:border-cyan-500"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full glow-border bg-cyan-500/20 hover:bg-cyan-500/30">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Studio Info */}
            <div className="space-y-6 lg:space-y-8">
              {/* Contact Information */}
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg lg:text-xl text-purple-400">Studio Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-cyan-400" />
                    <span className="text-gray-300">hello@trilliongames.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-cyan-400" />
                    <span className="text-gray-300">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-cyan-400" />
                    <span className="text-gray-300">San Francisco, CA</span>
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg lg:text-xl text-purple-400">Follow Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-gray-600 hover:border-cyan-500 bg-transparent"
                    >
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-gray-600 hover:border-cyan-500 bg-transparent"
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-gray-600 hover:border-cyan-500 bg-transparent"
                    >
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter */}
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg lg:text-xl text-purple-400">Newsletter</CardTitle>
                  <CardDescription className="text-gray-400">
                    Stay updated with our latest games and development news.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={newsletter}
                      onChange={(e) => setNewsletter(e.target.value)}
                      className="bg-gray-800/50 border-gray-600 focus:border-cyan-500"
                      required
                    />
                    <Button
                      type="submit"
                      className="w-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50"
                    >
                      Subscribe
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg lg:text-xl text-purple-400">Our Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-800/50 rounded-lg p-6 lg:p-8 text-center">
                    <MapPin className="h-10 w-10 lg:h-12 lg:w-12 text-cyan-400 mx-auto mb-4" />
                    <p className="text-gray-300">San Francisco, CA</p>
                    <p className="text-sm text-gray-400 mt-2">Interactive map coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

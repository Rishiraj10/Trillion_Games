"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Users, Target, Lightbulb, Calendar, Mail, Github, Linkedin, Twitter } from "lucide-react"
import { useData } from "@/contexts/data-context"
import { useSound } from "@/components/sound-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  const { teamMembers } = useData()
  const { playClick, playHover } = useSound()

  const activeTeamMembers = teamMembers.filter((member) => member.isActive)

  const timeline = [
    {
      year: "2020",
      title: "Studio Founded",
      description: "Trillion Games was born from a shared vision to create innovative indie games",
    },
    {
      year: "2021",
      title: "First Prototype",
      description: "Development began on our first game concept, laying the foundation for Neon Nexus",
    },
    {
      year: "2022",
      title: "Team Expansion",
      description: "Grew from 2 to 8 team members, bringing in specialized talent",
    },
    {
      year: "2023",
      title: "Neon Nexus Release",
      description: "Our debut title launched to critical acclaim and commercial success",
    },
    {
      year: "2024",
      title: "Multiple Projects",
      description: "Currently developing 3 new titles while supporting our existing games",
    },
  ]

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 lg:mb-20 animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass-card border border-purple-500/30 mb-6 lg:mb-8">
              <Users className="h-4 w-4 text-purple-400 mr-2" />
              <span className="text-sm text-purple-300 font-medium">Meet the Team Behind the Magic</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 lg:mb-8">
              <span className="glow-text">About</span>
              <br />
              <span className="text-white">Trillion Games</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We're an indie game studio passionate about creating immersive, innovative gaming experiences that push
              the boundaries of what's possible in interactive entertainment.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-24">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To create games that inspire, challenge, and bring people together through innovative gameplay and compelling narratives.",
                color: "text-cyan-400",
                bgColor: "bg-cyan-500/10",
                borderColor: "border-cyan-500/20",
              },
              {
                icon: Lightbulb,
                title: "Our Vision",
                description:
                  "To be recognized as a leading indie studio that consistently delivers groundbreaking gaming experiences.",
                color: "text-purple-400",
                bgColor: "bg-purple-500/10",
                borderColor: "border-purple-500/20",
              },
              {
                icon: Users,
                title: "Our Values",
                description:
                  "Innovation, quality, community, and passion drive everything we do in our game development process.",
                color: "text-green-400",
                bgColor: "bg-green-500/10",
                borderColor: "border-green-500/20",
              },
            ].map((item, index) => (
              <Card
                key={item.title}
                className={`glass-card ${item.borderColor} text-center animate-slide-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div className={`mx-auto p-3 lg:p-4 rounded-full ${item.bgColor} w-fit mb-4`}>
                    <item.icon className={`h-6 w-6 lg:h-8 lg:w-8 ${item.color}`} />
                  </div>
                  <CardTitle className={`text-lg lg:text-xl ${item.color}`}>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300 text-sm lg:text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Studio History */}
          <div className="mb-16 lg:mb-24 animate-fade-in">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold glow-text-purple mb-4 lg:mb-6">
                Our Journey
              </h2>
              <p className="text-lg lg:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Founded in 2020 by a group of passionate developers, Trillion Games started as a dream to create games
                that would redefine what indie studios could achieve. From our humble beginnings in a small co-working
                space to our current state-of-the-art studio, we've remained committed to our core values of innovation
                and quality.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-16 lg:mb-24">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold glow-text text-center mb-12 lg:mb-16">
              Development Timeline
            </h2>
            <div className="space-y-6 lg:space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row items-start gap-4 lg:gap-6 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 glass-card rounded-full flex items-center justify-center border border-cyan-500/30 group hover:border-cyan-400/50 transition-colors">
                      <Calendar className="h-6 w-6 lg:h-8 lg:w-8 text-cyan-400 group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                  <div className="flex-1 glass-card p-4 lg:p-6 rounded-lg border border-gray-700/50 hover:border-cyan-500/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:gap-4 mb-3">
                      <Badge variant="outline" className="border-cyan-500/50 text-cyan-400 w-fit">
                        {item.year}
                      </Badge>
                      <h3 className="text-xl lg:text-2xl font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="text-gray-300 text-base lg:text-lg leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-16 lg:mb-24">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold glow-text mb-4 lg:mb-6">
                Meet Our Team
              </h2>
              <p className="text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
                The talented individuals who bring our gaming visions to life
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {activeTeamMembers.map((member, index) => (
                <Card
                  key={member.id}
                  className="glass-card-hover text-center group animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-4">
                    <div className="relative w-24 h-24 lg:w-32 lg:h-32 mx-auto mb-4 lg:mb-6">
                      <Image
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        width={128}
                        height={128}
                        className="rounded-full object-cover border-4 border-cyan-500/30 group-hover:border-cyan-400/50 transition-colors"
                      />
                      <div className="absolute -bottom-2 -right-2 w-5 h-5 lg:w-6 lg:h-6 bg-green-400 rounded-full border-4 border-black"></div>
                    </div>
                    <CardTitle className="text-lg lg:text-xl text-white group-hover:text-cyan-400 transition-colors">
                      {member.name}
                    </CardTitle>
                    <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                      {member.role}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-gray-300 text-sm leading-relaxed">{member.bio}</CardDescription>

                    <div className="flex items-center justify-center space-x-2 lg:space-x-3">
                      {member.social.twitter && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-blue-500/20 hover:text-blue-400"
                          onClick={playClick}
                          onMouseEnter={playHover}
                        >
                          <Twitter className="h-4 w-4" />
                        </Button>
                      )}
                      {member.social.linkedin && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-blue-600/20 hover:text-blue-500"
                          onClick={playClick}
                          onMouseEnter={playHover}
                        >
                          <Linkedin className="h-4 w-4" />
                        </Button>
                      )}
                      {member.social.github && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-gray-600/20 hover:text-gray-300"
                          onClick={playClick}
                          onMouseEnter={playHover}
                        >
                          <Github className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-cyan-500/20 hover:text-cyan-400"
                        onClick={playClick}
                        onMouseEnter={playHover}
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center glass-card p-8 lg:p-12 rounded-2xl border border-purple-500/20 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 glow-text-purple">
              Join Our Journey
            </h2>
            <p className="text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 max-w-3xl mx-auto leading-relaxed">
              We're always looking for talented individuals who share our passion for creating exceptional games.
              Whether you're a developer, artist, or just a gaming enthusiast, we'd love to hear from you.
            </p>
            <Button
              asChild
              size="lg"
              className="neon-button-purple px-6 lg:px-8 py-3 lg:py-4 text-base lg:text-lg h-auto"
              onClick={playClick}
            >
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, FileText, Gamepad2, TrendingUp, Activity } from "lucide-react"
import { useData } from "@/contexts/data-context"

export function AdminDashboard() {
  const { games, blogPosts, teamMembers } = useData()

  const stats = [
    {
      title: "Total Games",
      value: games.length,
      change: "+2 this month",
      icon: Gamepad2,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
    },
    {
      title: "Blog Posts",
      value: blogPosts.length,
      change: "+5 this month",
      icon: FileText,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Team Members",
      value: teamMembers.filter((member) => member.isActive).length,
      change: "+1 this month",
      icon: Users,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      title: "Active Projects",
      value: games.filter((game) => game.status !== "Released").length,
      change: "2 in development",
      icon: Activity,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
    },
  ]

  const recentActivity = [
    { action: "New game added", item: "Stellar Forge", time: "2 hours ago", type: "game" },
    { action: "Blog post published", item: "Development Update", time: "1 day ago", type: "blog" },
    { action: "Team member updated", item: "Alex Chen", time: "3 days ago", type: "team" },
    { action: "Game status changed", item: "Quantum Drift", time: "1 week ago", type: "game" },
  ]

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6 xl:space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="glass-card p-3 sm:p-4 lg:p-6 xl:p-8 border border-cyan-500/20 rounded-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold glow-text mb-1 sm:mb-2">
              Welcome back, Admin
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm lg:text-base xl:text-lg">
              Here's what's happening with your gaming studio today.
            </p>
          </div>
          <div className="text-left lg:text-right">
            <p className="text-xs lg:text-sm text-gray-500">Last login</p>
            <p className="text-cyan-400 font-medium text-xs sm:text-sm lg:text-base">Today at 9:30 AM</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 xl:gap-6">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className={`glass-card ${stat.borderColor} animate-slide-up cursor-pointer hover:scale-105 transition-transform`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1 sm:pb-2 p-2 sm:p-3 lg:p-4">
              <CardTitle className="text-xs lg:text-sm font-medium text-gray-400 leading-tight">{stat.title}</CardTitle>
              <div className={`p-1 sm:p-1.5 lg:p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent className="p-2 sm:p-3 lg:p-4 pt-0">
              <div className={`text-base sm:text-lg lg:text-2xl xl:text-3xl font-bold ${stat.color} mb-0.5 sm:mb-1`}>
                {stat.value}
              </div>
              <p className="text-xs text-gray-500 leading-tight">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 xl:gap-8">
        {/* Recent Activity */}
        <Card className="glass-card animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <CardHeader className="p-3 sm:p-4 lg:p-5 xl:p-6">
            <CardTitle className="flex items-center text-sm sm:text-base lg:text-lg xl:text-xl">
              <Activity className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-cyan-400" />
              Recent Activity
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm lg:text-base">
              Latest changes and updates across your platform
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-5 xl:p-6 pt-0">
            <div className="space-y-2 sm:space-y-3 lg:space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4 p-1.5 sm:p-2 lg:p-3 rounded-lg hover:bg-gray-800/30 transition-colors cursor-pointer"
                >
                  <div
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                      activity.type === "game"
                        ? "bg-cyan-400"
                        : activity.type === "blog"
                          ? "bg-purple-400"
                          : "bg-green-400"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs lg:text-sm font-medium text-gray-300 truncate">{activity.action}</p>
                    <p className="text-xs lg:text-sm text-gray-500 truncate">{activity.item}</p>
                  </div>
                  <div className="text-xs text-gray-500 whitespace-nowrap">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Overview */}
        <Card className="glass-card animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <CardHeader className="p-3 sm:p-4 lg:p-5 xl:p-6">
            <CardTitle className="flex items-center text-sm sm:text-base lg:text-lg xl:text-xl">
              <TrendingUp className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-purple-400" />
              Quick Overview
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm lg:text-base">
              Key metrics and status updates
            </CardDescription>
          </CardHeader>
          <CardContent className="p-3 sm:p-4 lg:p-5 xl:p-6 pt-0 space-y-3 sm:space-y-4 lg:space-y-6">
            <div>
              <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                <span className="text-xs lg:text-sm text-gray-400">Games by Status</span>
              </div>
              <div className="flex flex-wrap gap-1 lg:gap-2">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                  Released: {games.filter((g) => g.status === "Released").length}
                </Badge>
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                  Early Access: {games.filter((g) => g.status === "Early Access").length}
                </Badge>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                  Coming Soon: {games.filter((g) => g.status === "Coming Soon").length}
                </Badge>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                <span className="text-xs lg:text-sm text-gray-400">Blog Posts by Category</span>
              </div>
              <div className="flex flex-wrap gap-1 lg:gap-2">
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                  Dev Blog: {blogPosts.filter((p) => p.category === "Dev Blog").length}
                </Badge>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                  Patch Notes: {blogPosts.filter((p) => p.category === "Patch Notes").length}
                </Badge>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5 sm:mb-2">
                <span className="text-xs lg:text-sm text-gray-400">Team Status</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
                <div className="flex items-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-3 lg:h-3 bg-green-400 rounded-full mr-1 lg:mr-2"></div>
                  <span className="text-xs lg:text-sm text-gray-300">
                    {teamMembers.filter((m) => m.isActive).length} Active
                  </span>
                </div>
                <div className="flex items-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-3 lg:h-3 bg-gray-400 rounded-full mr-1 lg:mr-2"></div>
                  <span className="text-xs lg:text-sm text-gray-300">
                    {teamMembers.filter((m) => !m.isActive).length} Inactive
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

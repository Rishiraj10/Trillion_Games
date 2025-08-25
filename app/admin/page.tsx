"use client"

import { useState } from "react"
import { AdminLogin } from "@/components/admin/admin-login"
import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { GameManagement } from "@/components/admin/game-management"
import { BlogManagement } from "@/components/admin/blog-management"
import { TeamManagement } from "@/components/admin/team-management"
import { MessageManagement } from "@/components/admin/message-management"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutDashboard, Gamepad2, FileText, Users, LogOut, Zap, Menu, MessageSquare } from "lucide-react"
import { useSound } from "@/components/sound-provider"
import { DataProvider } from "@/contexts/data-context"

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")
  const { playClick, playHover } = useSound()

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    playClick()
    setIsLoggedIn(false)
    setActiveTab("dashboard")
  }

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, shortLabel: "Home" },
    { id: "games", label: "Games", icon: Gamepad2, shortLabel: "Games" },
    { id: "blog", label: "Blog", icon: FileText, shortLabel: "Blog" },
    { id: "team", label: "Team", icon: Users, shortLabel: "Team" },
    { id: "messages", label: "Messages", icon: MessageSquare, shortLabel: "Messages" },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard />
      case "games":
        return <GameManagement />
      case "blog":
        return <BlogManagement />
      case "team":
        return <TeamManagement />
      case "messages":
        return <MessageManagement />
      default:
        return <AdminDashboard />
    }
  }

  if (!isLoggedIn) {
    return (
      <DataProvider>
        <AdminLogin onLogin={handleLogin} />
      </DataProvider>
    )
  }

  return (
    <DataProvider>
      <div className="min-h-screen bg-black text-white">
        {/* Mobile/Tablet Header */}
        <div className="lg:hidden sticky top-0 z-50 glass-card border-b border-gray-700/50 p-2 sm:p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-cyan-400 animate-pulse-glow" />
              <span className="text-xs sm:text-sm font-bold glow-text">ADMIN PANEL</span>
            </div>
            <div className="flex items-center space-x-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-300 hover:text-cyan-400 h-8 w-8 sm:h-9 sm:w-9"
                    onClick={playClick}
                  >
                    <Menu className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-56 sm:w-64 glass-card border-gray-700/50 p-0">
                  <div className="p-3 sm:p-4 border-b border-gray-700/50">
                    <div className="flex items-center space-x-2">
                      <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                      <div>
                        <h2 className="text-sm sm:text-base lg:text-lg font-bold glow-text">TRILLION GAMES</h2>
                        <p className="text-xs text-gray-400">Admin Panel</p>
                      </div>
                    </div>
                  </div>
                  <nav className="p-3 sm:p-4 space-y-1 sm:space-y-2">
                    {menuItems.map((item) => (
                      <Button
                        key={item.id}
                        variant={activeTab === item.id ? "default" : "ghost"}
                        className={`w-full justify-start h-8 sm:h-9 md:h-10 text-xs sm:text-sm ${
                          activeTab === item.id
                            ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                            : "text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10"
                        }`}
                        onClick={() => {
                          playClick()
                          setActiveTab(item.id)
                        }}
                      >
                        <item.icon className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        {item.label}
                      </Button>
                    ))}
                    <div className="pt-3 sm:pt-4 border-t border-gray-700/50">
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 sm:h-9 md:h-10 text-xs sm:text-sm"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-1.5 sm:mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        Logout
                      </Button>
                    </div>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="flex h-screen">
            {/* Desktop Sidebar */}
            <div className="w-56 xl:w-64 2xl:w-72 glass-card border-r border-gray-700/50 flex flex-col">
              {/* Logo */}
              <div className="p-4 xl:p-5 2xl:p-6 border-b border-gray-700/50">
                <div className="flex items-center space-x-2 xl:space-x-3">
                  <div className="relative">
                    <Zap className="h-6 w-6 xl:h-7 xl:w-7 2xl:h-8 2xl:w-8 text-cyan-400 animate-pulse-glow" />
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"></div>
                  </div>
                  <div>
                    <h1 className="text-base xl:text-lg 2xl:text-xl font-black glow-text">TRILLION GAMES</h1>
                    <p className="text-xs xl:text-sm text-gray-400">Admin Panel</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-3 xl:p-4 space-y-1 xl:space-y-2">
                {menuItems.map((item) => (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? "default" : "ghost"}
                    className={`w-full justify-start h-9 xl:h-10 2xl:h-12 text-sm xl:text-base ${
                      activeTab === item.id
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10"
                    }`}
                    onClick={() => {
                      playClick()
                      setActiveTab(item.id)
                    }}
                    onMouseEnter={playHover}
                  >
                    <item.icon className="mr-2 xl:mr-3 h-4 w-4 xl:h-5 xl:w-5" />
                    {item.label}
                  </Button>
                ))}
              </nav>

              {/* Logout */}
              <div className="p-3 xl:p-4 border-t border-gray-700/50">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10 h-9 xl:h-10 2xl:h-12 text-sm xl:text-base"
                  onClick={handleLogout}
                  onMouseEnter={playHover}
                >
                  <LogOut className="mr-2 xl:mr-3 h-4 w-4 xl:h-5 xl:w-5" />
                  Logout
                </Button>
              </div>
            </div>

            {/* Desktop Content */}
            <div className="flex-1 overflow-auto">
              <div className="p-4 xl:p-5 2xl:p-6">
                <div className="glass-card border-gray-700/50 rounded-lg p-4 xl:p-5 2xl:p-6 min-h-[calc(100vh-2rem)] xl:min-h-[calc(100vh-2.5rem)] 2xl:min-h-[calc(100vh-3rem)]">
                  {renderContent()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Content with Tabs */}
        <div className="lg:hidden">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="h-[calc(100vh-3rem)] sm:h-[calc(100vh-3.5rem)]"
          >
            {/* Mobile Tab Navigation */}
            <div className="sticky top-[3rem] sm:top-[3.5rem] z-40 glass-card border-b border-gray-700/50">
              <TabsList className="w-full h-auto p-0.5 sm:p-1 bg-transparent grid grid-cols-5 gap-0.5 sm:gap-1">
                {menuItems.map((item) => (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    className="flex flex-col items-center py-1.5 sm:py-2 px-1 text-xs data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
                    onClick={playClick}
                  >
                    <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 mb-0.5 sm:mb-1" />
                    <span className="sm:inline hidden">{item.shortLabel}</span>
                    <span className="sm:hidden text-[10px]">{item.shortLabel.slice(0, 3)}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Mobile Tab Content */}
            <div className="overflow-auto h-[calc(100vh-6rem)] sm:h-[calc(100vh-7rem)]">
              <TabsContent value="dashboard" className="p-2 sm:p-3 m-0">
                <AdminDashboard />
              </TabsContent>
              <TabsContent value="games" className="p-2 sm:p-3 m-0">
                <GameManagement />
              </TabsContent>
              <TabsContent value="blog" className="p-2 sm:p-3 m-0">
                <BlogManagement />
              </TabsContent>
              <TabsContent value="team" className="p-2 sm:p-3 m-0">
                <TeamManagement />
              </TabsContent>
              <TabsContent value="messages" className="p-2 sm:p-3 m-0">
                <MessageManagement />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </DataProvider>
  )
}

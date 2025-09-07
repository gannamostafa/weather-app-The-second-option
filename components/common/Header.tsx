"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AuthDialog } from "@/components/auth/AuthDialog"
import { useAuth } from "@/hooks/useAuth"
import { Menu, X, Cloud, Calendar, BarChart3, Map, User, Settings, LogOut, TrendingUp } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [authDialogOpen, setAuthDialogOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")
  const { user, logout } = useAuth()

  const handleAuthClick = (mode: "login" | "register") => {
    setAuthMode(mode)
    setAuthDialogOpen(true)
  }

  return (
    <>
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Cloud className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">WeatherPredict</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="/#dashboard"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </a>
              <a
                href="/#events"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <Calendar className="h-4 w-4" />
                <span>Events</span>
              </a>
              <a
                href="/maps"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <Map className="h-4 w-4" />
                <span>Maps</span>
              </a>
              <a
                href="/analytics"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <TrendingUp className="h-4 w-4" />
                <span>Analytics</span>
              </a>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{user.name}</p>
                        <p className="w-[200px] truncate text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <a href="/profile" className="flex items-center space-x-2 cursor-pointer">
                        <User className="h-4 w-4" />
                        <span>Profile</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="h-4 w-4 mr-2" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Button variant="outline" onClick={() => handleAuthClick("login")}>
                    Sign In
                  </Button>
                  <Button onClick={() => handleAuthClick("register")}>Get Started</Button>
                </>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 space-y-4">
              <a
                href="/#dashboard"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </a>
              <a
                href="/#events"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <Calendar className="h-4 w-4" />
                <span>Events</span>
              </a>
              <a
                href="/maps"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <Map className="h-4 w-4" />
                <span>Maps</span>
              </a>
              <a
                href="/analytics"
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors"
              >
                <TrendingUp className="h-4 w-4" />
                <span>Analytics</span>
              </a>

              {user ? (
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                      <AvatarFallback>
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                    <a href="/profile">
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-4">
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => handleAuthClick("login")}>
                    Sign In
                  </Button>
                  <Button className="w-full" onClick={() => handleAuthClick("register")}>
                    Get Started
                  </Button>
                </div>
              )}
            </nav>
          )}
        </div>
      </header>

      <AuthDialog isOpen={authDialogOpen} onClose={() => setAuthDialogOpen(false)} defaultMode={authMode} />
    </>
  )
}

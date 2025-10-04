import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import { Lightbulb, CreditCard, User, LogOut } from 'lucide-react'
import Button from './ui/Button'

const Navbar = () => {
  const { user, logout } = useUser()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl gradient-text">IdeaForge</span>
          </Link>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1">
              <CreditCard className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">{user?.scanCredits || 0} credits</span>
            </div>

            <div className="flex items-center space-x-1">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{user?.email}</span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
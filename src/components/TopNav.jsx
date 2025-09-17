import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Bell, Settings, User, LogOut } from 'lucide-react'

export default function TopNav() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface shadow-sm border-b px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">
            Welcome back, {user?.name || user?.email?.split('@')[0] || 'Creator'}!
          </h1>
          <p className="text-text-secondary">Let's create something amazing today</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-md">
            <Bell className="h-5 w-5" />
          </button>
          <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-md">
            <Settings className="h-5 w-5" />
          </button>
          <div className="relative group">
            <button className="flex items-center space-x-2 p-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-md">
              <User className="h-5 w-5" />
              <span className="text-sm">{user?.email}</span>
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <button
                onClick={logout}
                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-text-secondary hover:bg-gray-50 hover:text-text-primary"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
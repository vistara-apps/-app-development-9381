import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  PenTool, 
  Palette, 
  FileImage, 
  Calendar, 
  BarChart3,
  Sparkles
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Create Content', href: '/create', icon: PenTool },
  { name: 'Brand Kit', href: '/brand-kit', icon: Palette },
  { name: 'Templates', href: '/templates', icon: FileImage },
  { name: 'Schedule', href: '/schedule', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-surface shadow-card flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-text-primary">ContentSpark</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t">
        <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white text-sm">
          <div className="font-medium">Pro Plan</div>
          <div className="text-blue-100">Upgrade for more features</div>
        </div>
      </div>
    </div>
  )
}
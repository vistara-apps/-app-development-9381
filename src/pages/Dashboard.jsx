import React from 'react'
import { useProject } from '../contexts/ProjectContext'
import { PenTool, Calendar, BarChart3, TrendingUp, Users, Eye } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function Dashboard() {
  const { currentProject, content, scheduledPosts } = useProject()

  const stats = [
    {
      name: 'Total Content Created',
      value: content.length.toString(),
      icon: PenTool,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Scheduled Posts',
      value: scheduledPosts.filter(post => post.status === 'pending').length.toString(),
      icon: Calendar,
      change: '+3%',
      changeType: 'positive'
    },
    {
      name: 'Total Engagement',
      value: '2.4K',
      icon: TrendingUp,
      change: '+18%',
      changeType: 'positive'
    },
    {
      name: 'Followers Growth',
      value: '+127',
      icon: Users,
      change: '+23%',
      changeType: 'positive'
    }
  ]

  const chartData = [
    { name: 'Mon', engagement: 400, reach: 240 },
    { name: 'Tue', engagement: 300, reach: 139 },
    { name: 'Wed', engagement: 200, reach: 980 },
    { name: 'Thu', engagement: 278, reach: 390 },
    { name: 'Fri', engagement: 189, reach: 480 },
    { name: 'Sat', engagement: 239, reach: 380 },
    { name: 'Sun', engagement: 349, reach: 430 }
  ]

  const recentContent = content.slice(-3).reverse()

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back to {currentProject?.name || 'ContentSpark AI'}!
        </h1>
        <p className="opacity-90">
          Here's an overview of your content performance and upcoming scheduled posts.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <div key={index} className="card-default">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary font-medium">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-text-secondary text-sm ml-1">
                  from last week
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 card-default">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-text-primary">
              Engagement Overview
            </h2>
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary rounded-full mr-2"></div>
                <span className="text-sm text-text-secondary">Engagement</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-accent rounded-full mr-2"></div>
                <span className="text-sm text-text-secondary">Reach</span>
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="hsl(220, 80%, 50%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(220, 80%, 50%)', strokeWidth: 2 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="reach" 
                  stroke="hsl(180, 60%, 55%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(180, 60%, 55%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Content */}
        <div className="card-default">
          <h2 className="text-lg font-semibold text-text-primary mb-6">
            Recent Content
          </h2>
          <div className="space-y-4">
            {recentContent.length > 0 ? (
              recentContent.map((item) => (
                <div key={item.id} className="border-l-4 border-primary pl-4">
                  <h3 className="font-medium text-text-primary text-sm">
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1 line-clamp-2">
                    {item.generatedText?.substring(0, 80)}...
                  </p>
                  <p className="text-xs text-text-secondary mt-2">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <PenTool className="h-12 w-12 text-text-secondary/50 mx-auto mb-3" />
                <p className="text-text-secondary">No content created yet</p>
                <p className="text-sm text-text-secondary mt-1">
                  Start creating content to see it here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="card-default text-center group hover:shadow-lg transition-shadow cursor-pointer">
          <PenTool className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Create Content</h3>
          <p className="text-text-secondary text-sm">Generate new AI-powered content</p>
        </div>
        
        <div className="card-default text-center group hover:shadow-lg transition-shadow cursor-pointer">
          <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Schedule Posts</h3>
          <p className="text-text-secondary text-sm">Plan your content calendar</p>
        </div>
        
        <div className="card-default text-center group hover:shadow-lg transition-shadow cursor-pointer">
          <BarChart3 className="h-8 w-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">View Analytics</h3>
          <p className="text-text-secondary text-sm">Track performance metrics</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
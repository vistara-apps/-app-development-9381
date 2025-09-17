import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import { PenTool, Calendar, TrendingUp, FileText, ArrowRight } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Dashboard() {
  const { content, scheduledPosts } = useApp()

  const stats = [
    {
      name: 'Content Created',
      value: content.length,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Posts Scheduled',
      value: scheduledPosts.length,
      icon: Calendar,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Engagement Rate',
      value: '12.4%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ]

  const recentContent = content.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary mt-1">
            Here's what's happening with your content today
          </p>
        </div>
        <Link to="/create">
          <Button className="mt-4 md:mt-0 flex items-center">
            <PenTool className="mr-2 h-4 w-4" />
            Create Content
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                <p className="text-2xl font-semibold text-text-primary">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/create" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <PenTool className="h-8 w-8 text-primary mb-2" />
            <h3 className="font-medium text-text-primary">Generate Content</h3>
            <p className="text-sm text-text-secondary">Create new posts with AI</p>
          </Link>
          <Link to="/brand-kit" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="h-8 w-8 bg-accent rounded mb-2"></div>
            <h3 className="font-medium text-text-primary">Manage Brand</h3>
            <p className="text-sm text-text-secondary">Update brand assets</p>
          </Link>
          <Link to="/templates" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="h-8 w-8 bg-green-500 rounded mb-2"></div>
            <h3 className="font-medium text-text-primary">Browse Templates</h3>
            <p className="text-sm text-text-secondary">Find design templates</p>
          </Link>
          <Link to="/schedule" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <Calendar className="h-8 w-8 text-purple-600 mb-2" />
            <h3 className="font-medium text-text-primary">Schedule Posts</h3>
            <p className="text-sm text-text-secondary">Plan your content</p>
          </Link>
        </div>
      </Card>

      {/* Recent Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Recent Content</h2>
            <Link to="/create" className="text-primary hover:underline text-sm flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          {recentContent.length > 0 ? (
            <div className="space-y-3">
              {recentContent.map((item) => (
                <div key={item.contentId} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary capitalize">{item.type}</span>
                    <span className="text-xs text-text-secondary">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1 line-clamp-2">{item.generatedText}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">No content created yet</p>
              <Link to="/create">
                <Button size="sm" className="mt-2">Create your first content</Button>
              </Link>
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Upcoming Posts</h2>
            <Link to="/schedule" className="text-primary hover:underline text-sm flex items-center">
              View all <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          {scheduledPosts.length > 0 ? (
            <div className="space-y-3">
              {scheduledPosts.slice(0, 3).map((post) => (
                <div key={post.scheduledPostId} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary capitalize">{post.platform}</span>
                    <span className="text-xs text-text-secondary">
                      {new Date(post.scheduledTime).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center mt-1">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      post.status === 'pending' ? 'bg-yellow-400' :
                      post.status === 'posted' ? 'bg-green-400' : 'bg-red-400'
                    }`}></div>
                    <span className="text-sm text-text-secondary capitalize">{post.status}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">No scheduled posts</p>
              <Link to="/schedule">
                <Button size="sm" className="mt-2">Schedule your first post</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
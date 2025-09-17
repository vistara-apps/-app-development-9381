import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageCircle, Share } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' }
  ]

  const metrics = [
    {
      name: 'Total Reach',
      value: '12.4K',
      change: '+12%',
      trend: 'up',
      icon: Eye,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      name: 'Engagement Rate',
      value: '8.2%',
      change: '+3.1%',
      trend: 'up',
      icon: Heart,
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      name: 'New Followers',
      value: '342',
      change: '+18%',
      trend: 'up',
      icon: Users,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      name: 'Comments',
      value: '89',
      change: '-5%',
      trend: 'down',
      icon: MessageCircle,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ]

  const topPosts = [
    {
      id: 1,
      content: 'Monday motivation: Every expert was once a beginner. Start where you are, use what you have...',
      platform: 'Instagram',
      likes: 234,
      comments: 18,
      shares: 12,
      date: '2024-01-15'
    },
    {
      id: 2,
      content: 'Behind the scenes: How we develop features that actually solve user problems...',
      platform: 'LinkedIn',
      likes: 189,
      comments: 24,
      shares: 8,
      date: '2024-01-14'
    },
    {
      id: 3,
      content: 'Quick tip: Use these 3 strategies to improve your content engagement...',
      platform: 'Twitter',
      likes: 156,
      comments: 31,
      shares: 45,
      date: '2024-01-13'
    }
  ]

  const platformData = [
    { name: 'Instagram', posts: 12, engagement: '9.2%', followers: '+45', color: 'bg-pink-500' },
    { name: 'Twitter', posts: 18, engagement: '7.8%', followers: '+32', color: 'bg-blue-400' },
    { name: 'LinkedIn', posts: 8, engagement: '11.5%', followers: '+28', color: 'bg-blue-700' },
    { name: 'Facebook', posts: 6, engagement: '5.4%', followers: '+12', color: 'bg-blue-600' }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-1">
            Track your content performance and audience growth
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="mt-4 md:mt-0 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          {timeRanges.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <Card key={metric.name}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">{metric.name}</p>
                <p className="text-2xl font-semibold text-text-primary mt-1">{metric.value}</p>
                <div className="flex items-center mt-2">
                  <TrendingUp className={`h-4 w-4 mr-1 ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`} />
                  <span className={`text-sm ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${metric.bg}`}>
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Performance Chart */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
          <BarChart3 className="mr-2 h-5 w-5" />
          Performance Overview
        </h2>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-text-secondary">Chart visualization would appear here</p>
            <p className="text-sm text-text-secondary mt-1">Showing engagement trends over time</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Performing Posts */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6">Top Performing Posts</h2>
          <div className="space-y-4">
            {topPosts.map((post, index) => (
              <div key={post.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    #{index + 1} • {post.platform}
                  </span>
                  <span className="text-xs text-text-secondary">{post.date}</span>
                </div>
                <p className="text-sm text-text-primary mb-3 line-clamp-2">{post.content}</p>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <div className="flex items-center">
                    <Heart className="h-4 w-4 mr-1" />
                    {post.likes}
                  </div>
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    {post.comments}
                  </div>
                  <div className="flex items-center">
                    <Share className="h-4 w-4 mr-1" />
                    {post.shares}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Performance */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6">Platform Performance</h2>
          <div className="space-y-4">
            {platformData.map((platform) => (
              <div key={platform.name} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${platform.color} mr-3`}></div>
                    <h3 className="font-medium text-text-primary">{platform.name}</h3>
                  </div>
                  <span className="text-sm text-text-secondary">{platform.posts} posts</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Engagement:</span>
                    <span className="ml-2 font-medium text-text-primary">{platform.engagement}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">New Followers:</span>
                    <span className="ml-2 font-medium text-green-600">{platform.followers}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Export Options */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary">Export Analytics</h2>
            <p className="text-text-secondary">Download detailed reports for further analysis</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">Export CSV</Button>
            <Button variant="outline">Export PDF</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
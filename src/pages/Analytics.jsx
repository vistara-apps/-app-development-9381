import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageCircle, Share } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' },
    { value: '1y', label: 'Last year' }
  ]

  const engagementData = [
    { date: 'Mon', likes: 120, comments: 45, shares: 23, views: 1200 },
    { date: 'Tue', likes: 180, comments: 67, shares: 34, views: 1800 },
    { date: 'Wed', likes: 150, comments: 52, shares: 28, views: 1500 },
    { date: 'Thu', likes: 220, comments: 89, shares: 45, views: 2200 },
    { date: 'Fri', likes: 280, comments: 102, shares: 67, views: 2800 },
    { date: 'Sat', likes: 350, comments: 134, shares: 89, views: 3500 },
    { date: 'Sun', likes: 420, comments: 167, shares: 112, views: 4200 }
  ]

  const platformData = [
    { name: 'Instagram', value: 45, color: '#E4405F' },
    { name: 'Twitter', value: 25, color: '#1DA1F2' },
    { name: 'LinkedIn', value: 20, color: '#0077B5' },
    { name: 'Facebook', value: 10, color: '#1877F2' }
  ]

  const contentPerformance = [
    { type: 'Video Posts', engagement: 85, reach: 12500 },
    { type: 'Image Posts', engagement: 65, reach: 8900 },
    { type: 'Carousel Posts', engagement: 75, reach: 10200 },
    { type: 'Text Posts', engagement: 45, reach: 5600 }
  ]

  const stats = [
    {
      name: 'Total Engagement',
      value: '24.5K',
      change: '+18.2%',
      changeType: 'positive',
      icon: Heart
    },
    {
      name: 'Total Reach',
      value: '128.3K',
      change: '+12.5%',
      changeType: 'positive',
      icon: Eye
    },
    {
      name: 'Followers Growth',
      value: '+1,284',
      change: '+23.1%',
      changeType: 'positive',
      icon: Users
    },
    {
      name: 'Avg. Engagement Rate',
      value: '4.8%',
      change: '+0.8%',
      changeType: 'positive',
      icon: TrendingUp
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary">Track your content performance and audience insights</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="input-default sm:w-48"
        >
          {timeRanges.map(range => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {/* Stats Overview */}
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
                  vs last period
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Engagement Trends */}
        <div className="lg:col-span-2 card-default">
          <h2 className="text-lg font-semibold text-text-primary mb-6">
            Engagement Trends
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="likes" 
                  stroke="#E4405F" 
                  strokeWidth={2}
                  name="Likes"
                />
                <Line 
                  type="monotone" 
                  dataKey="comments" 
                  stroke="#1DA1F2" 
                  strokeWidth={2}
                  name="Comments"
                />
                <Line 
                  type="monotone" 
                  dataKey="shares" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Shares"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="card-default">
          <h2 className="text-lg font-semibold text-text-primary mb-6">
            Platform Distribution
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {platformData.map((platform, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: platform.color }}
                  />
                  <span className="text-text-primary">{platform.name}</span>
                </div>
                <span className="text-text-secondary">{platform.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Performance */}
      <div className="card-default">
        <h2 className="text-lg font-semibold text-text-primary mb-6">
          Content Performance by Type
        </h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={contentPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="type" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="engagement" fill="hsl(220, 80%, 50%)" name="Engagement Rate %" />
              <Bar dataKey="reach" fill="hsl(180, 60%, 55%)" name="Reach" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Content */}
      <div className="card-default">
        <h2 className="text-lg font-semibold text-text-primary mb-6">
          Top Performing Content
        </h2>
        <div className="space-y-4">
          {[
            {
              title: "5 Tips for Better Social Media Engagement",
              type: "Video Post",
              platform: "Instagram",
              engagement: "1,234 likes, 89 comments",
              date: "2 days ago"
            },
            {
              title: "Behind the scenes of our latest project",
              type: "Carousel Post",
              platform: "LinkedIn",
              engagement: "892 likes, 45 comments",
              date: "4 days ago"
            },
            {
              title: "Quick productivity hack for busy entrepreneurs",
              type: "Image Post",
              platform: "Twitter",
              engagement: "567 likes, 34 retweets",
              date: "1 week ago"
            }
          ].map((post, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium text-text-primary mb-1">{post.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <span>{post.type}</span>
                  <span>•</span>
                  <span>{post.platform}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-text-primary">{post.engagement}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-default">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Key Insights
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Best Posting Time</p>
                <p className="text-sm text-text-secondary">Your audience is most active between 6-8 PM</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Top Content Type</p>
                <p className="text-sm text-text-secondary">Video posts generate 40% more engagement</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Trending Hashtags</p>
                <p className="text-sm text-text-secondary">#productivity #entrepreneur #tips</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-default">
          <h2 className="text-lg font-semibold text-text-primary mb-4">
            Recommendations
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Increase Video Content</p>
                <p className="text-sm text-text-secondary">Consider creating more video posts for better engagement</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Post Consistency</p>
                <p className="text-sm text-text-secondary">Maintain daily posting schedule for optimal reach</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
              <div>
                <p className="text-sm text-text-primary font-medium">Engagement Strategy</p>
                <p className="text-sm text-text-secondary">Respond to comments within 2 hours for better algorithm performance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
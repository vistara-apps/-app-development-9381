import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { Calendar, Clock, Plus, Edit2, Trash2, Play, Pause } from 'lucide-react'
import { format, addDays, startOfWeek } from 'date-fns'

function Scheduling() {
  const { content, scheduledPosts, schedulePost } = useProject()
  const [view, setView] = useState('calendar') // 'calendar' or 'list'
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedContent, setSelectedContent] = useState(null)
  const [scheduleData, setScheduleData] = useState({
    platform: 'instagram',
    date: '',
    time: '',
    timezone: 'UTC'
  })

  const platforms = [
    { value: 'instagram', label: 'Instagram', color: '#E4405F' },
    { value: 'twitter', label: 'Twitter', color: '#1DA1F2' },
    { value: 'linkedin', label: 'LinkedIn', color: '#0077B5' },
    { value: 'facebook', label: 'Facebook', color: '#1877F2' },
    { value: 'tiktok', label: 'TikTok', color: '#000000' }
  ]

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()
  const startOfCurrentWeek = startOfWeek(today)
  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(startOfCurrentWeek, i))

  const handleSchedule = (contentItem) => {
    setSelectedContent(contentItem)
    setShowScheduleModal(true)
  }

  const submitSchedule = (e) => {
    e.preventDefault()
    if (!selectedContent || !scheduleData.date || !scheduleData.time) return

    const scheduledTime = new Date(`${scheduleData.date}T${scheduleData.time}`)
    schedulePost(selectedContent.id, scheduleData.platform, scheduledTime.toISOString())
    
    setShowScheduleModal(false)
    setSelectedContent(null)
    setScheduleData({
      platform: 'instagram',
      date: '',
      time: '',
      timezone: 'UTC'
    })
  }

  const getScheduledPostsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    return scheduledPosts.filter(post => {
      const postDate = format(new Date(post.scheduledTime), 'yyyy-MM-dd')
      return postDate === dateStr
    })
  }

  const getContentById = (contentId) => {
    return content.find(item => item.id === contentId)
  }

  const getPlatformColor = (platform) => {
    return platforms.find(p => p.value === platform)?.color || '#666'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Content Scheduling</h1>
          <p className="text-text-secondary">Plan and schedule your content across platforms</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('calendar')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                view === 'calendar' 
                  ? 'bg-white text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                view === 'list' 
                  ? 'bg-white text-text-primary shadow-sm' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {view === 'calendar' ? (
        /* Calendar View */
        <div className="card-default">
          <div className="grid grid-cols-7 gap-4 mb-6">
            {weekDays.map((day, index) => {
              const date = weekDates[index]
              const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
              const scheduledPostsForDate = getScheduledPostsForDate(date)

              return (
                <div key={day} className="min-h-[200px]">
                  <div className={`text-center p-2 rounded-lg mb-2 ${
                    isToday ? 'bg-primary text-white' : 'bg-gray-50 text-text-primary'
                  }`}>
                    <div className="font-medium">{day}</div>
                    <div className="text-sm">{format(date, 'MMM d')}</div>
                  </div>
                  
                  <div className="space-y-1">
                    {scheduledPostsForDate.map((post) => {
                      const contentItem = getContentById(post.contentId)
                      if (!contentItem) return null

                      return (
                        <div
                          key={post.id}
                          className="text-xs p-2 rounded border-l-2 bg-gray-50 hover:bg-gray-100 cursor-pointer"
                          style={{ borderLeftColor: getPlatformColor(post.platform) }}
                        >
                          <div className="font-medium text-text-primary truncate">
                            {contentItem.type.charAt(0).toUpperCase() + contentItem.type.slice(1)}
                          </div>
                          <div className="text-text-secondary">
                            {format(new Date(post.scheduledTime), 'h:mm a')}
                          </div>
                          <div className="capitalize text-text-secondary">
                            {post.platform}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {scheduledPosts.length > 0 ? (
            scheduledPosts.map((post) => {
              const contentItem = getContentById(post.contentId)
              if (!contentItem) return null

              return (
                <div key={post.id} className="card-default">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: getPlatformColor(post.platform) }}
                      />
                      <div>
                        <h3 className="font-medium text-text-primary">
                          {contentItem.type.charAt(0).toUpperCase() + contentItem.type.slice(1)} - {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}
                        </h3>
                        <p className="text-sm text-text-secondary">
                          {contentItem.generatedText?.substring(0, 100)}...
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {format(new Date(post.scheduledTime), 'MMM d, yyyy')}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {format(new Date(post.scheduledTime), 'h:mm a')}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            post.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            post.status === 'posted' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="text-text-secondary hover:text-text-primary">
                        <Edit2 className="h-5 w-5" />
                      </button>
                      <button className="text-text-secondary hover:text-red-600">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="card-default text-center py-12">
              <Calendar className="h-12 w-12 text-text-secondary/50 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">No scheduled posts</h3>
              <p className="text-text-secondary">Start scheduling your content to see it here</p>
            </div>
          )}
        </div>
      )}

      {/* Unscheduled Content */}
      <div className="card-default">
        <h2 className="text-lg font-semibold text-text-primary mb-6">Unscheduled Content</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.filter(item => 
            !scheduledPosts.some(post => post.contentId === item.id)
          ).map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-medium text-text-primary mb-2">
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </h3>
              <p className="text-sm text-text-secondary mb-3 line-clamp-3">
                {item.generatedText?.substring(0, 150)}...
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">
                  {format(new Date(item.createdAt), 'MMM d, yyyy')}
                </span>
                <button
                  onClick={() => handleSchedule(item)}
                  className="btn-primary text-sm"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Schedule
                </button>
              </div>
            </div>
          ))}
        </div>

        {content.filter(item => 
          !scheduledPosts.some(post => post.contentId === item.id)
        ).length === 0 && (
          <div className="text-center py-8">
            <p className="text-text-secondary">All your content is scheduled!</p>
          </div>
        )}
      </div>

      {/* Schedule Modal */}
      {showScheduleModal && selectedContent && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowScheduleModal(false)} />
            
            <div className="relative bg-surface rounded-lg shadow-modal w-full max-w-md p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-text-primary">Schedule Post</h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <Plus className="h-6 w-6 rotate-45" />
                </button>
              </div>

              <form onSubmit={submitSchedule} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Platform
                  </label>
                  <select
                    value={scheduleData.platform}
                    onChange={(e) => setScheduleData(prev => ({ ...prev, platform: e.target.value }))}
                    className="input-default"
                  >
                    {platforms.map(platform => (
                      <option key={platform.value} value={platform.value}>
                        {platform.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={scheduleData.date}
                    onChange={(e) => setScheduleData(prev => ({ ...prev, date: e.target.value }))}
                    min={format(today, 'yyyy-MM-dd')}
                    required
                    className="input-default"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={scheduleData.time}
                    onChange={(e) => setScheduleData(prev => ({ ...prev, time: e.target.value }))}
                    required
                    className="input-default"
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-text-primary mb-2">Content Preview</h4>
                  <p className="text-sm text-text-secondary">
                    {selectedContent.generatedText?.substring(0, 200)}...
                  </p>
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary flex-1">
                    <Calendar className="h-5 w-5 mr-2" />
                    Schedule Post
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowScheduleModal(false)}
                    className="btn-ghost flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Scheduling
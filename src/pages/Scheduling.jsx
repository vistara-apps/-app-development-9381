import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Calendar, Clock, Plus, Send, Edit3 } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'

export default function Scheduling() {
  const { content, scheduledPosts, schedulePost } = useApp()
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedContent, setSelectedContent] = useState(null)
  const [scheduleData, setScheduleData] = useState({
    platform: 'twitter',
    scheduledTime: '',
    scheduledDate: ''
  })

  const platforms = [
    { value: 'twitter', label: 'Twitter', color: 'bg-blue-400' },
    { value: 'instagram', label: 'Instagram', color: 'bg-pink-400' },
    { value: 'facebook', label: 'Facebook', color: 'bg-blue-600' },
    { value: 'linkedin', label: 'LinkedIn', color: 'bg-blue-700' }
  ]

  const handleSchedule = () => {
    if (selectedContent && scheduleData.scheduledDate && scheduleData.scheduledTime) {
      const scheduledDateTime = new Date(`${scheduleData.scheduledDate}T${scheduleData.scheduledTime}`)
      
      schedulePost({
        contentId: selectedContent.contentId,
        platform: scheduleData.platform,
        scheduledTime: scheduledDateTime.toISOString()
      })
      
      setShowScheduleModal(false)
      setSelectedContent(null)
      setScheduleData({
        platform: 'twitter',
        scheduledTime: '',
        scheduledDate: ''
      })
    }
  }

  const openScheduleModal = (contentItem) => {
    setSelectedContent(contentItem)
    setShowScheduleModal(true)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'posted': return 'bg-green-100 text-green-800'
      case 'failed': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPlatformColor = (platform) => {
    const platformData = platforms.find(p => p.value === platform)
    return platformData?.color || 'bg-gray-400'
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Schedule Posts</h1>
        <p className="text-text-secondary mt-1">
          Plan and schedule your content across multiple platforms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Available Content */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
            <Edit3 className="mr-2 h-5 w-5" />
            Available Content
          </h2>
          
          {content.length > 0 ? (
            <div className="space-y-4">
              {content.map((item) => (
                <div key={item.contentId} className="p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-sm font-medium text-primary capitalize bg-blue-100 px-2 py-1 rounded">
                          {item.type}
                        </span>
                        <span className="text-xs text-text-secondary ml-2">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-text-primary line-clamp-3">{item.generatedText}</p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => openScheduleModal(item)}
                      className="ml-4 flex items-center"
                    >
                      <Calendar className="mr-1 h-4 w-4" />
                      Schedule
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Edit3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">No content available to schedule</p>
              <Button size="sm" className="mt-2">Create Content</Button>
            </div>
          )}
        </Card>

        {/* Scheduled Posts */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Scheduled Posts
          </h2>
          
          {scheduledPosts.length > 0 ? (
            <div className="space-y-4">
              {scheduledPosts.map((post) => (
                <div key={post.scheduledPostId} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getPlatformColor(post.platform)}`}></div>
                      <span className="text-sm font-medium text-text-primary capitalize">
                        {post.platform}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(post.status)}`}>
                      {post.status}
                    </span>
                  </div>
                  <div className="text-sm text-text-secondary mb-2">
                    Scheduled for: {new Date(post.scheduledTime).toLocaleString()}
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm">Cancel</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">No posts scheduled yet</p>
            </div>
          )}
        </Card>
      </div>

      {/* Scheduling Calendar Preview */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-6">Content Calendar</h2>
        <div className="grid grid-cols-7 gap-2 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="p-2 font-medium text-text-secondary bg-gray-50 rounded">
              {day}
            </div>
          ))}
          {Array.from({ length: 35 }, (_, i) => (
            <div key={i} className="p-2 h-20 border rounded hover:bg-gray-50 cursor-pointer">
              <div className="text-sm text-text-secondary">{((i % 31) + 1)}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Schedule Modal */}
      <Modal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        title="Schedule Post"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Platform
            </label>
            <select
              value={scheduleData.platform}
              onChange={(e) => setScheduleData(prev => ({ ...prev, platform: e.target.value }))}
              className="input"
            >
              {platforms.map((platform) => (
                <option key={platform.value} value={platform.value}>
                  {platform.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              value={scheduleData.scheduledDate}
              onChange={(e) => setScheduleData(prev => ({ ...prev, scheduledDate: e.target.value }))}
            />
            <Input
              label="Time"
              type="time"
              value={scheduleData.scheduledTime}
              onChange={(e) => setScheduleData(prev => ({ ...prev, scheduledTime: e.target.value }))}
            />
          </div>

          {selectedContent && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-text-primary">{selectedContent.generatedText}</p>
            </div>
          )}

          <div className="flex space-x-2 pt-4">
            <Button onClick={handleSchedule} className="flex-1">
              Schedule Post
            </Button>
            <Button variant="outline" onClick={() => setShowScheduleModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
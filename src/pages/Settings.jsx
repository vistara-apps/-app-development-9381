import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { User, Bell, Shield, CreditCard, Palette, Globe, Save } from 'lucide-react'

function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [settings, setSettings] = useState({
    // Profile settings
    name: user?.name || '',
    email: user?.email || '',
    bio: '',
    website: '',
    
    // Notification settings
    emailNotifications: true,
    pushNotifications: true,
    marketingEmails: false,
    weeklyReports: true,
    
    // Privacy settings
    profileVisibility: 'public',
    analyticsSharing: false,
    
    // App preferences
    defaultTimezone: 'UTC',
    defaultPlatform: 'instagram',
    autoScheduling: false
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'preferences', label: 'Preferences', icon: Palette }
  ]

  const handleInputChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = () => {
    // Here you would typically save to your backend
    console.log('Saving settings:', settings)
    // Show success toast
  }

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Information</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={settings.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="input-default"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="input-default"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Bio
        </label>
        <textarea
          value={settings.bio}
          onChange={(e) => handleInputChange('bio', e.target.value)}
          placeholder="Tell us about yourself..."
          className="input-default h-24 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Website
        </label>
        <input
          type="url"
          value={settings.website}
          onChange={(e) => handleInputChange('website', e.target.value)}
          placeholder="https://yourwebsite.com"
          className="input-default"
        />
      </div>

      <div className="pt-4 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Picture</h3>
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xl font-medium text-white">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <button className="btn-outline text-sm">
              Change Photo
            </button>
            <p className="text-xs text-text-secondary mt-1">
              JPG, PNG up to 2MB
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {[
            { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
            { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive push notifications in browser' },
            { key: 'marketingEmails', label: 'Marketing Emails', description: 'Receive promotional emails and updates' },
            { key: 'weeklyReports', label: 'Weekly Reports', description: 'Get weekly analytics and performance reports' }
          ].map((notification) => (
            <div key={notification.key} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-text-primary">{notification.label}</p>
                <p className="text-sm text-text-secondary">{notification.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings[notification.key]}
                  onChange={(e) => handleInputChange(notification.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderPrivacyTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Privacy Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Profile Visibility
            </label>
            <select
              value={settings.profileVisibility}
              onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
              className="input-default"
            >
              <option value="public">Public - Anyone can see your profile</option>
              <option value="private">Private - Only you can see your profile</option>
              <option value="contacts">Contacts - Only your contacts can see your profile</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-medium text-text-primary">Analytics Sharing</p>
              <p className="text-sm text-text-secondary">Allow ContentSpark to use anonymized analytics for platform improvements</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.analyticsSharing}
                onChange={(e) => handleInputChange('analyticsSharing', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Security</h3>
        <div className="space-y-3">
          <button className="btn-outline w-full sm:w-auto">
            Change Password
          </button>
          <button className="btn-outline w-full sm:w-auto">
            Enable Two-Factor Authentication
          </button>
          <button className="btn-outline w-full sm:w-auto">
            Download My Data
          </button>
        </div>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Current Plan</h3>
        <div className="card-featured">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-lg font-semibold text-text-primary capitalize">
                {user?.subscriptionTier} Plan
              </h4>
              <p className="text-text-secondary">
                {user?.subscriptionTier === 'pro' ? '$69/month' : '$29/month'}
              </p>
            </div>
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              Active
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <p className="text-text-secondary">Next billing date: January 15, 2024</p>
            <p className="text-text-secondary">Payment method: •••• •••• •••• 4242</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
        <div className="space-y-3">
          {[
            { date: 'Dec 15, 2023', amount: '$69.00', status: 'Paid' },
            { date: 'Nov 15, 2023', amount: '$69.00', status: 'Paid' },
            { date: 'Oct 15, 2023', amount: '$69.00', status: 'Paid' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
              <div>
                <p className="font-medium text-text-primary">{invoice.date}</p>
                <p className="text-sm text-text-secondary">Pro Plan</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-text-primary">{invoice.amount}</p>
                <p className="text-sm text-green-600">{invoice.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <button className="btn-outline">
          Update Payment Method
        </button>
        <button className="btn-outline">
          Upgrade Plan
        </button>
        <button className="text-red-600 hover:text-red-700 text-sm font-medium">
          Cancel Subscription
        </button>
      </div>
    </div>
  )

  const renderPreferencesTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">App Preferences</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Default Timezone
            </label>
            <select
              value={settings.defaultTimezone}
              onChange={(e) => handleInputChange('defaultTimezone', e.target.value)}
              className="input-default"
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Chicago">Central Time</option>
              <option value="America/Denver">Mountain Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Default Platform
            </label>
            <select
              value={settings.defaultPlatform}
              onChange={(e) => handleInputChange('defaultPlatform', e.target.value)}
              className="input-default"
            >
              <option value="instagram">Instagram</option>
              <option value="twitter">Twitter</option>
              <option value="linkedin">LinkedIn</option>
              <option value="facebook">Facebook</option>
              <option value="tiktok">TikTok</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-medium text-text-primary">Auto-scheduling</p>
            <p className="text-sm text-text-secondary">Automatically schedule content at optimal times</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.autoScheduling}
              onChange={(e) => handleInputChange('autoScheduling', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Danger Zone</h3>
        <div className="space-y-3">
          <button className="btn-outline text-red-600 border-red-300 hover:bg-red-50">
            Delete All Content
          </button>
          <button className="btn-outline text-red-600 border-red-300 hover:bg-red-50">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your account settings and preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                  }`}
                >
                  <IconComponent className="mr-3 h-5 w-5" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card-default">
            {activeTab === 'profile' && renderProfileTab()}
            {activeTab === 'notifications' && renderNotificationsTab()}
            {activeTab === 'privacy' && renderPrivacyTab()}
            {activeTab === 'billing' && renderBillingTab()}
            {activeTab === 'preferences' && renderPreferencesTab()}

            <div className="pt-6 border-t border-gray-200 mt-8">
              <button
                onClick={handleSave}
                className="btn-primary"
              >
                <Save className="h-5 w-5 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [projects, setProjects] = useState([
    {
      projectId: '1',
      projectName: 'My Brand',
      createdAt: new Date().toISOString()
    }
  ])

  const [brandKits, setBrandKits] = useState([
    {
      brandKitId: '1',
      projectId: '1',
      name: 'Primary Brand',
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      fontFamily: 'Inter',
      logoUrl: null
    }
  ])

  const [templates, setTemplates] = useState([
    {
      templateId: '1',
      projectId: '1',
      name: 'Social Post Template',
      type: 'post',
      imageUrl: '/api/placeholder/400/400'
    },
    {
      templateId: '2',
      projectId: '1',
      name: 'Story Template',
      type: 'story',
      imageUrl: '/api/placeholder/300/533'
    }
  ])

  const [content, setContent] = useState([])
  const [scheduledPosts, setScheduledPosts] = useState([])

  const createContent = (contentData) => {
    const newContent = {
      contentId: Date.now().toString(),
      ...contentData,
      createdAt: new Date().toISOString()
    }
    setContent(prev => [newContent, ...prev])
    return newContent
  }

  const schedulePost = (postData) => {
    const scheduledPost = {
      scheduledPostId: Date.now().toString(),
      ...postData,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    setScheduledPosts(prev => [scheduledPost, ...prev])
    return scheduledPost
  }

  const updateBrandKit = (brandKitId, updates) => {
    setBrandKits(prev => prev.map(kit => 
      kit.brandKitId === brandKitId ? { ...kit, ...updates } : kit
    ))
  }

  const value = {
    projects,
    brandKits,
    templates,
    content,
    scheduledPosts,
    createContent,
    schedulePost,
    updateBrandKit,
    setProjects,
    setBrandKits,
    setTemplates
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const ProjectContext = createContext()

export function useProject() {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export function ProjectProvider({ children }) {
  const { user } = useAuth()
  const [currentProject, setCurrentProject] = useState(null)
  const [projects, setProjects] = useState([])
  const [brandKits, setBrandKits] = useState([])
  const [templates, setTemplates] = useState([])
  const [content, setContent] = useState([])
  const [scheduledPosts, setScheduledPosts] = useState([])

  useEffect(() => {
    if (user) {
      // Load user's projects and data
      loadUserData()
    }
  }, [user])

  const loadUserData = () => {
    // Simulate loading data from API
    const mockProject = {
      id: '1',
      name: 'My Content Project',
      createdAt: new Date().toISOString()
    }
    
    const mockBrandKit = {
      id: '1',
      projectId: '1',
      name: 'Default Brand Kit',
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      fontFamily: 'Inter',
      logoUrl: null
    }

    const mockTemplates = [
      {
        id: '1',
        projectId: '1',
        name: 'Instagram Post',
        type: 'post',
        imageUrl: '/api/placeholder/400/400'
      },
      {
        id: '2',
        projectId: '1',
        name: 'Instagram Story',
        type: 'story',
        imageUrl: '/api/placeholder/400/700'
      }
    ]

    setProjects([mockProject])
    setCurrentProject(mockProject)
    setBrandKits([mockBrandKit])
    setTemplates(mockTemplates)
  }

  const createProject = (name) => {
    const newProject = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString()
    }
    setProjects(prev => [...prev, newProject])
    setCurrentProject(newProject)
    return newProject
  }

  const addContent = (newContent) => {
    const contentWithId = {
      ...newContent,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setContent(prev => [...prev, contentWithId])
    return contentWithId
  }

  const schedulePost = (contentId, platform, scheduledTime) => {
    const newScheduledPost = {
      id: Date.now().toString(),
      contentId,
      platform,
      scheduledTime,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    setScheduledPosts(prev => [...prev, newScheduledPost])
    return newScheduledPost
  }

  const value = {
    currentProject,
    setCurrentProject,
    projects,
    brandKits,
    setBrandKits,
    templates,
    setTemplates,
    content,
    setContent,
    scheduledPosts,
    createProject,
    addContent,
    schedulePost
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}
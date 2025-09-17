import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { Search, Filter, Download, Eye, Heart, Plus } from 'lucide-react'

function Templates() {
  const { templates } = useProject()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  const templateTypes = [
    { value: 'all', label: 'All Templates' },
    { value: 'post', label: 'Instagram Posts' },
    { value: 'story', label: 'Instagram Stories' },
    { value: 'reel', label: 'Reels' }
  ]

  const mockTemplates = [
    {
      id: '1',
      name: 'Modern Gradient Post',
      type: 'post',
      category: 'Business',
      imageUrl: 'https://via.placeholder.com/400x400/3B82F6/FFFFFF?text=Modern+Post',
      downloads: 1234,
      likes: 89
    },
    {
      id: '2',
      name: 'Minimalist Quote',
      type: 'post',
      category: 'Quotes',
      imageUrl: 'https://via.placeholder.com/400x400/10B981/FFFFFF?text=Quote+Post',
      downloads: 856,
      likes: 67
    },
    {
      id: '3',
      name: 'Product Showcase',
      type: 'story',
      category: 'E-commerce',
      imageUrl: 'https://via.placeholder.com/400x700/F59E0B/FFFFFF?text=Product+Story',
      downloads: 432,
      likes: 23
    },
    {
      id: '4',
      name: 'Behind the Scenes',
      type: 'reel',
      category: 'Lifestyle',
      imageUrl: 'https://via.placeholder.com/400x700/EF4444/FFFFFF?text=BTS+Reel',
      downloads: 2103,
      likes: 156
    },
    {
      id: '5',
      name: 'Educational Carousel',
      type: 'post',
      category: 'Education',
      imageUrl: 'https://via.placeholder.com/400x400/8B5CF6/FFFFFF?text=Education',
      downloads: 765,
      likes: 94
    },
    {
      id: '6',
      name: 'Event Announcement',
      type: 'story',
      category: 'Events',
      imageUrl: 'https://via.placeholder.com/400x700/06B6D4/FFFFFF?text=Event+Story',
      downloads: 543,
      likes: 38
    }
  ]

  const filteredTemplates = mockTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || template.type === selectedType
    return matchesSearch && matchesType
  })

  const handleTemplateClick = (template) => {
    setSelectedTemplate(template)
  }

  const closeModal = () => {
    setSelectedTemplate(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Templates</h1>
          <p className="text-text-secondary">Professional templates for your content</p>
        </div>
        <button className="btn-primary">
          <Plus className="h-5 w-5 mr-2" />
          Upload Template
        </button>
      </div>

      {/* Filters */}
      <div className="card-default">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-default pl-10"
              />
            </div>
          </div>
          <div className="sm:w-48">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="input-default"
            >
              {templateTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="card-default group cursor-pointer hover:shadow-lg transition-all duration-200"
            onClick={() => handleTemplateClick(template)}
          >
            <div className="relative overflow-hidden rounded-lg mb-4">
              <img
                src={template.imageUrl}
                alt={template.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-2">
                  <button className="bg-white/90 hover:bg-white text-text-primary p-2 rounded-full">
                    <Eye className="h-5 w-5" />
                  </button>
                  <button className="bg-white/90 hover:bg-white text-text-primary p-2 rounded-full">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-1">{template.name}</h3>
              <p className="text-sm text-text-secondary mb-3">{template.category}</p>
              
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <Download className="h-3 w-3 mr-1" />
                    {template.downloads.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <Heart className="h-3 w-3 mr-1" />
                    {template.likes}
                  </span>
                </div>
                <span className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs font-medium">
                  {template.type.charAt(0).toUpperCase() + template.type.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="card-default text-center py-12">
          <Filter className="h-12 w-12 text-text-secondary/50 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No templates found</h3>
          <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={closeModal} />
            
            <div className="relative bg-surface rounded-lg shadow-modal w-full max-w-2xl p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-text-primary">{selectedTemplate.name}</h2>
                <button
                  onClick={closeModal}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <Plus className="h-6 w-6 rotate-45" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedTemplate.imageUrl}
                    alt={selectedTemplate.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-text-primary mb-2">Template Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Category:</span>
                        <span className="text-text-primary">{selectedTemplate.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Type:</span>
                        <span className="text-text-primary capitalize">{selectedTemplate.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Downloads:</span>
                        <span className="text-text-primary">{selectedTemplate.downloads.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Likes:</span>
                        <span className="text-text-primary">{selectedTemplate.likes}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full btn-primary">
                      <Download className="h-5 w-5 mr-2" />
                      Use This Template
                    </button>
                    <button className="w-full btn-outline">
                      <Heart className="h-5 w-5 mr-2" />
                      Add to Favorites
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Templates
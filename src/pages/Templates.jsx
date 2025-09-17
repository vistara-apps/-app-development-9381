import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { FileImage, Grid, List, Search, Filter, Plus } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

export default function Templates() {
  const { templates } = useApp()
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || template.type === filterType
    return matchesSearch && matchesFilter
  })

  const templateTypes = [
    { value: 'all', label: 'All Templates' },
    { value: 'post', label: 'Social Posts' },
    { value: 'story', label: 'Stories' },
    { value: 'reel', label: 'Reels' }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Templates</h1>
          <p className="text-text-secondary mt-1">
            Browse and manage your content templates
          </p>
        </div>
        <Button className="mt-4 md:mt-0 flex items-center">
          <Plus className="mr-2 h-4 w-4" />
          Create Template
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <Input
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              {templateTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            
            <div className="flex border rounded-md">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Templates Grid/List */}
      {filteredTemplates.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <Card key={template.templateId} className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <FileImage className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="font-medium text-text-primary mb-1">{template.name}</h3>
                <p className="text-sm text-text-secondary capitalize mb-3">{template.type}</p>
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">Use Template</Button>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <div className="space-y-4">
              {filteredTemplates.map((template) => (
                <div key={template.templateId} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FileImage className="h-8 w-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text-primary">{template.name}</h3>
                      <p className="text-sm text-text-secondary capitalize">{template.type}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm">Use Template</Button>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )
      ) : (
        <Card>
          <div className="text-center py-12">
            <FileImage className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No templates found</h3>
            <p className="text-text-secondary mb-4">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Create your first template to get started'
              }
            </p>
            <Button>Create Template</Button>
          </div>
        </Card>
      )}

      {/* Template Categories */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Template Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg text-center hover:bg-gray-50 cursor-pointer">
            <div className="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <div className="w-6 h-6 bg-blue-500 rounded"></div>
            </div>
            <h3 className="font-medium text-text-primary">Social Posts</h3>
            <p className="text-sm text-text-secondary">Square format templates</p>
          </div>
          <div className="p-4 border rounded-lg text-center hover:bg-gray-50 cursor-pointer">
            <div className="w-12 h-12 bg-green-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <div className="w-4 h-8 bg-green-500 rounded"></div>
            </div>
            <h3 className="font-medium text-text-primary">Stories</h3>
            <p className="text-sm text-text-secondary">Vertical story templates</p>
          </div>
          <div className="p-4 border rounded-lg text-center hover:bg-gray-50 cursor-pointer">
            <div className="w-12 h-12 bg-purple-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
              <div className="w-6 h-6 bg-purple-500 rounded"></div>
            </div>
            <h3 className="font-medium text-text-primary">Reels</h3>
            <p className="text-sm text-text-secondary">Video format templates</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
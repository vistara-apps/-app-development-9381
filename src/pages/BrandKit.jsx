import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { Palette, Upload, Save, Plus, Edit2, Trash2 } from 'lucide-react'

function BrandKit() {
  const { brandKits, setBrandKits } = useProject()
  const [editingKit, setEditingKit] = useState(null)
  const [showNewKit, setShowNewKit] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    primaryColor: '#3B82F6',
    secondaryColor: '#10B981',
    fontFamily: 'Inter',
    logoUrl: ''
  })

  const fontOptions = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins',
    'Source Sans Pro',
    'Nunito'
  ]

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingKit) {
      // Update existing brand kit
      setBrandKits(prev => 
        prev.map(kit => 
          kit.id === editingKit.id 
            ? { ...kit, ...formData, updatedAt: new Date().toISOString() }
            : kit
        )
      )
      setEditingKit(null)
    } else {
      // Create new brand kit
      const newKit = {
        id: Date.now().toString(),
        projectId: '1', // You would get this from current project
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      setBrandKits(prev => [...prev, newKit])
      setShowNewKit(false)
    }

    // Reset form
    setFormData({
      name: '',
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      fontFamily: 'Inter',
      logoUrl: ''
    })
  }

  const startEditing = (kit) => {
    setFormData({
      name: kit.name,
      primaryColor: kit.primaryColor,
      secondaryColor: kit.secondaryColor,
      fontFamily: kit.fontFamily,
      logoUrl: kit.logoUrl || ''
    })
    setEditingKit(kit)
    setShowNewKit(true)
  }

  const deleteKit = (kitId) => {
    if (confirm('Are you sure you want to delete this brand kit?')) {
      setBrandKits(prev => prev.filter(kit => kit.id !== kitId))
    }
  }

  const cancelEditing = () => {
    setEditingKit(null)
    setShowNewKit(false)
    setFormData({
      name: '',
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      fontFamily: 'Inter',
      logoUrl: ''
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Brand Kit</h1>
          <p className="text-text-secondary">Manage your brand colors, fonts, and assets</p>
        </div>
        <button
          onClick={() => setShowNewKit(true)}
          className="btn-primary"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Brand Kit
        </button>
      </div>

      {/* Brand Kits Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {brandKits.map((kit) => (
          <div key={kit.id} className="card-default">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-text-primary">{kit.name}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => startEditing(kit)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  <Edit2 className="h-5 w-5" />
                </button>
                <button
                  onClick={() => deleteKit(kit.id)}
                  className="text-text-secondary hover:text-red-600"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Colors */}
              <div>
                <h4 className="font-medium text-text-primary mb-3">Brand Colors</h4>
                <div className="flex space-x-4">
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-lg border-2 border-gray-200 mb-2"
                      style={{ backgroundColor: kit.primaryColor }}
                    />
                    <p className="text-xs text-text-secondary">Primary</p>
                    <p className="text-xs font-mono text-text-primary">{kit.primaryColor}</p>
                  </div>
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-lg border-2 border-gray-200 mb-2"
                      style={{ backgroundColor: kit.secondaryColor }}
                    />
                    <p className="text-xs text-text-secondary">Secondary</p>
                    <p className="text-xs font-mono text-text-primary">{kit.secondaryColor}</p>
                  </div>
                </div>
              </div>

              {/* Typography */}
              <div>
                <h4 className="font-medium text-text-primary mb-3">Typography</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p
                    className="text-lg text-text-primary mb-1"
                    style={{ fontFamily: kit.fontFamily }}
                  >
                    {kit.fontFamily}
                  </p>
                  <p
                    className="text-sm text-text-secondary"
                    style={{ fontFamily: kit.fontFamily }}
                  >
                    The quick brown fox jumps over the lazy dog
                  </p>
                </div>
              </div>

              {/* Logo */}
              <div>
                <h4 className="font-medium text-text-primary mb-3">Logo</h4>
                <div className="bg-gray-50 rounded-lg p-6 border-2 border-dashed border-gray-200 text-center">
                  {kit.logoUrl ? (
                    <img
                      src={kit.logoUrl}
                      alt="Brand Logo"
                      className="h-16 mx-auto object-contain"
                    />
                  ) : (
                    <div className="text-text-secondary">
                      <Upload className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">No logo uploaded</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {brandKits.length === 0 && !showNewKit && (
          <div className="lg:col-span-2 card-default text-center py-12">
            <Palette className="h-12 w-12 text-text-secondary/50 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">No brand kits yet</h3>
            <p className="text-text-secondary mb-6">Create your first brand kit to maintain consistency across your content</p>
            <button
              onClick={() => setShowNewKit(true)}
              className="btn-primary"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Brand Kit
            </button>
          </div>
        )}
      </div>

      {/* New/Edit Brand Kit Form */}
      {showNewKit && (
        <div className="card-default">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">
              {editingKit ? 'Edit Brand Kit' : 'Create New Brand Kit'}
            </h3>
            <button
              onClick={cancelEditing}
              className="text-text-secondary hover:text-text-primary"
            >
              <Plus className="h-6 w-6 rotate-45" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Brand Kit Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="input-default"
                placeholder="e.g., Main Brand Kit"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Primary Color
                </label>
                <div className="flex space-x-3">
                  <input
                    type="color"
                    name="primaryColor"
                    value={formData.primaryColor}
                    onChange={handleInputChange}
                    className="w-12 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                    className="input-default flex-1"
                    placeholder="#3B82F6"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Secondary Color
                </label>
                <div className="flex space-x-3">
                  <input
                    type="color"
                    name="secondaryColor"
                    value={formData.secondaryColor}
                    onChange={handleInputChange}
                    className="w-12 h-10 rounded border border-gray-300"
                  />
                  <input
                    type="text"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                    className="input-default flex-1"
                    placeholder="#10B981"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Primary Font
              </label>
              <select
                name="fontFamily"
                value={formData.fontFamily}
                onChange={handleInputChange}
                className="input-default"
              >
                {fontOptions.map(font => (
                  <option key={font} value={font} style={{ fontFamily: font }}>
                    {font}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Logo URL (Optional)
              </label>
              <input
                type="url"
                name="logoUrl"
                value={formData.logoUrl}
                onChange={handleInputChange}
                className="input-default"
                placeholder="https://example.com/logo.png"
              />
            </div>

            <div className="flex space-x-4">
              <button type="submit" className="btn-primary">
                <Save className="h-5 w-5 mr-2" />
                {editingKit ? 'Update Brand Kit' : 'Create Brand Kit'}
              </button>
              <button
                type="button"
                onClick={cancelEditing}
                className="btn-ghost"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default BrandKit
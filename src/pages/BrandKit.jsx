import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Palette, Upload, Save, Plus } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

export default function BrandKit() {
  const { brandKits, updateBrandKit } = useApp()
  const [selectedKit, setSelectedKit] = useState(brandKits[0] || null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: selectedKit?.name || '',
    primaryColor: selectedKit?.primaryColor || '#3B82F6',
    secondaryColor: selectedKit?.secondaryColor || '#10B981',
    fontFamily: selectedKit?.fontFamily || 'Inter'
  })

  const fontOptions = [
    'Inter',
    'Roboto',
    'Open Sans',
    'Lato',
    'Montserrat',
    'Poppins',
    'Source Sans Pro',
    'Raleway'
  ]

  const handleSave = () => {
    if (selectedKit) {
      updateBrandKit(selectedKit.brandKitId, formData)
      setIsEditing(false)
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Brand Kit</h1>
        <p className="text-text-secondary mt-1">
          Manage your brand assets and maintain consistent visual identity
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Brand Settings */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text-primary flex items-center">
                <Palette className="mr-2 h-5 w-5" />
                Brand Settings
              </h2>
              <div className="flex space-x-2">
                {isEditing ? (
                  <>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSave} className="flex items-center">
                      <Save className="mr-1 h-4 w-4" />
                      Save
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)}>
                    Edit
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <Input
                label="Brand Kit Name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={!isEditing}
                placeholder="Enter brand kit name"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Primary Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="w-12 h-12 rounded-md border cursor-pointer disabled:cursor-not-allowed"
                    />
                    <Input
                      value={formData.primaryColor}
                      onChange={(e) => handleInputChange('primaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Secondary Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={formData.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="w-12 h-12 rounded-md border cursor-pointer disabled:cursor-not-allowed"
                    />
                    <Input
                      value={formData.secondaryColor}
                      onChange={(e) => handleInputChange('secondaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Font Family
                </label>
                <select
                  value={formData.fontFamily}
                  onChange={(e) => handleInputChange('fontFamily', e.target.value)}
                  disabled={!isEditing}
                  className="input"
                  style={{ fontFamily: formData.fontFamily }}
                >
                  {fontOptions.map((font) => (
                    <option key={font} value={font} style={{ fontFamily: font }}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Logo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-text-secondary">
                    {isEditing ? 'Click to upload logo' : 'No logo uploaded'}
                  </p>
                  {isEditing && (
                    <Button variant="outline" size="sm" className="mt-2">
                      Choose File
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Preview */}
        <div>
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-6">Preview</h2>
            
            <div className="space-y-4">
              {/* Color Palette */}
              <div>
                <h3 className="font-medium text-text-primary mb-3">Color Palette</h3>
                <div className="flex space-x-2">
                  <div
                    className="w-16 h-16 rounded-lg shadow-sm"
                    style={{ backgroundColor: formData.primaryColor }}
                  ></div>
                  <div
                    className="w-16 h-16 rounded-lg shadow-sm"
                    style={{ backgroundColor: formData.secondaryColor }}
                  ></div>
                </div>
                <div className="mt-2 text-sm text-text-secondary">
                  <div>Primary: {formData.primaryColor}</div>
                  <div>Secondary: {formData.secondaryColor}</div>
                </div>
              </div>

              {/* Typography */}
              <div>
                <h3 className="font-medium text-text-primary mb-3">Typography</h3>
                <div style={{ fontFamily: formData.fontFamily }}>
                  <div className="text-2xl font-bold text-text-primary mb-2">
                    Heading Text
                  </div>
                  <div className="text-base text-text-secondary">
                    This is how body text will appear using {formData.fontFamily} font family.
                  </div>
                </div>
              </div>

              {/* Sample Post */}
              <div>
                <h3 className="font-medium text-text-primary mb-3">Sample Post</h3>
                <div 
                  className="p-4 rounded-lg text-white"
                  style={{ backgroundColor: formData.primaryColor }}
                >
                  <div 
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: formData.fontFamily }}
                  >
                    Your Brand Post
                  </div>
                  <div 
                    className="text-sm opacity-90"
                    style={{ fontFamily: formData.fontFamily }}
                  >
                    This is how your content will look with your brand colors and typography.
                  </div>
                  <div 
                    className="inline-block mt-3 px-3 py-1 rounded text-sm font-medium"
                    style={{ 
                      backgroundColor: formData.secondaryColor,
                      fontFamily: formData.fontFamily 
                    }}
                  >
                    Learn More
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
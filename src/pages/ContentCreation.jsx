import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Sparkles, Copy, Download, Calendar, Wand2 } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { generateContent } from '../utils/aiService'

export default function ContentCreation() {
  const { createContent, brandKits } = useApp()
  const [prompt, setPrompt] = useState('')
  const [contentType, setContentType] = useState('post')
  const [tone, setTone] = useState('professional')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState('')

  const contentTypes = [
    { value: 'post', label: 'Social Media Post' },
    { value: 'caption', label: 'Image Caption' },
    { value: 'script', label: 'Video Script' }
  ]

  const tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'humorous', label: 'Humorous' },
    { value: 'inspirational', label: 'Inspirational' }
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      const content = await generateContent(prompt, contentType, tone)
      setGeneratedContent(content)
    } catch (error) {
      console.error('Error generating content:', error)
      setGeneratedContent('Sorry, there was an error generating content. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = () => {
    if (generatedContent) {
      createContent({
        userId: '1',
        projectId: '1',
        prompt,
        generatedText: generatedContent,
        type: contentType
      })
      setPrompt('')
      setGeneratedContent('')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Create Content</h1>
        <p className="text-text-secondary mt-1">
          Generate engaging content with the power of AI
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center">
            <Wand2 className="mr-2 h-5 w-5" />
            Content Generator
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Content Type
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="input"
              >
                {contentTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="input"
              >
                {tones.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Content Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to create. For example: 'Write a post about the benefits of morning meditation for busy professionals'"
                className="input min-h-[120px] resize-none"
                rows={5}
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Content
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Output Section */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-6">
            Generated Content
          </h2>
          
          {generatedContent ? (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-text-primary whitespace-pre-wrap">{generatedContent}</p>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  onClick={copyToClipboard}
                  variant="outline"
                  size="sm"
                  className="flex items-center"
                >
                  <Copy className="mr-1 h-4 w-4" />
                  Copy
                </Button>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="flex items-center"
                >
                  <Download className="mr-1 h-4 w-4" />
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center"
                >
                  <Calendar className="mr-1 h-4 w-4" />
                  Schedule
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">
                Enter a prompt and click "Generate Content" to see AI-generated content here
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Content Examples */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Example Prompts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => setPrompt("Write a motivational post about overcoming Monday blues for entrepreneurs")}>
            <h3 className="font-medium text-text-primary mb-2">Monday Motivation</h3>
            <p className="text-text-secondary text-sm">
              "Write a motivational post about overcoming Monday blues for entrepreneurs"
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => setPrompt("Create a caption for a behind-the-scenes photo of our product development process")}>
            <h3 className="font-medium text-text-primary mb-2">Behind the Scenes</h3>
            <p className="text-text-secondary text-sm">
              "Create a caption for a behind-the-scenes photo of our product development process"
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => setPrompt("Write a 60-second video script explaining the benefits of our new feature")}>
            <h3 className="font-medium text-text-primary mb-2">Product Feature</h3>
            <p className="text-text-secondary text-sm">
              "Write a 60-second video script explaining the benefits of our new feature"
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => setPrompt("Create a thank you post for reaching 10k followers with gratitude and future plans")}>
            <h3 className="font-medium text-text-primary mb-2">Milestone Celebration</h3>
            <p className="text-text-secondary text-sm">
              "Create a thank you post for reaching 10k followers with gratitude and future plans"
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
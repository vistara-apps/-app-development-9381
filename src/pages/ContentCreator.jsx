import React, { useState } from 'react'
import { useProject } from '../contexts/ProjectContext'
import { Sparkles, Copy, Save, Share, RefreshCw } from 'lucide-react'
import { OpenAI } from 'openai'

function ContentCreator() {
  const { addContent } = useProject()
  const [formData, setFormData] = useState({
    type: 'post',
    prompt: '',
    tone: 'professional',
    platform: 'instagram'
  })
  const [generatedContent, setGeneratedContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const contentTypes = [
    { value: 'post', label: 'Social Media Post' },
    { value: 'caption', label: 'Caption' },
    { value: 'script', label: 'Video Script' }
  ]

  const tones = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'funny', label: 'Funny' },
    { value: 'inspiring', label: 'Inspiring' },
    { value: 'educational', label: 'Educational' }
  ]

  const platforms = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'tiktok', label: 'TikTok' }
  ]

  const generateContent = async () => {
    if (!formData.prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Initialize OpenAI (you would need to set up your API key)
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      })

      const systemPrompt = `You are a professional content creator specializing in ${formData.platform} content. Create ${formData.type} content with a ${formData.tone} tone. The content should be engaging, platform-appropriate, and optimized for ${formData.platform}.`

      let response
      try {
        response = await openai.chat.completions.create({
          model: "google/gemini-2.0-flash-001",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: formData.prompt }
          ],
          max_tokens: 500,
          temperature: 0.7,
        })

        const content = response.choices[0]?.message?.content || 'Generated content will appear here'
        setGeneratedContent(content)
      } catch (apiError) {
        // Fallback to demo content if API fails
        const demoContent = generateDemoContent()
        setGeneratedContent(demoContent)
      }
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const generateDemoContent = () => {
    const demoContents = {
      post: {
        professional: "🚀 Exciting news! We're launching our new product line that will revolutionize how you work. Stay tuned for more updates! #Innovation #ProductLaunch #Excellence",
        casual: "Hey everyone! 👋 Just wanted to share something cool that happened today... Who else loves discovering new things? Drop a comment below! ✨",
        funny: "When you realize it's already Wednesday but your brain is still stuck in Monday mode 😅 Anyone else feeling this? #WednesdayMood #Relatable",
        inspiring: "💪 Remember: Every small step forward is progress. You don't have to be perfect, you just have to be consistent. What's one small step you're taking today? #Motivation #Growth",
        educational: "📚 Did you know? The average person spends 2.5 hours per day on social media. Here are 3 ways to make that time more productive: 1) Follow educational accounts 2) Engage meaningfully 3) Set time limits"
      },
      caption: {
        professional: "Innovation meets excellence in our latest project. Proud to share the results of months of dedicated work. #TeamWork #Innovation #Results",
        casual: "Living for these moments ✨ Sometimes the best things happen when you least expect them! What's been your highlight this week?",
        funny: "POV: You're trying to look professional in your Zoom meeting but your cat has other plans 🐱 #WorkFromHome #CatLife",
        inspiring: "🌟 Your potential is limitless. Don't let anyone (including yourself) convince you otherwise. Keep pushing boundaries and creating magic! #Potential #Magic #Limitless",
        educational: "💡 Quick tip: The 80/20 rule applies to content creation too. 80% of your results come from 20% of your efforts. Focus on what moves the needle most! #ProductivityTip"
      },
      script: {
        professional: "[Hook] What if I told you there's a simple way to increase productivity by 40%? [Problem] Most people struggle with time management... [Solution] Here's the proven method that top performers use... [CTA] Try this today and let me know your results!",
        casual: "[Hook] Okay, storytime! [Story] So yesterday I was trying to... [Lesson] And that's when I realized... [Engagement] Have you ever had a moment like this? Comment below!",
        funny: "[Hook] Things nobody tells you about adulting... [List] 1. You'll get excited about new sponges 2. You'll have opinions about vacuum cleaners 3. Grocery shopping becomes a sport [Outro] What would you add to this list?",
        inspiring: "[Hook] Your biggest breakthrough is waiting on the other side of your biggest fear. [Story] I used to be terrified of... [Transformation] But when I finally... [Encouragement] What fear will you face today?",
        educational: "[Hook] 3 mistakes that are killing your productivity [Problem] Most people think productivity is about doing more... [Truth] But it's actually about doing less of the right things [Steps] Here's how to fix it..."
      }
    }

    return demoContents[formData.type][formData.tone] || "Your generated content will appear here. This is a demo version."
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const saveContent = () => {
    if (!generatedContent) return

    const newContent = {
      prompt: formData.prompt,
      generatedText: generatedContent,
      type: formData.type,
      platform: formData.platform,
      tone: formData.tone
    }

    addContent(newContent)
    
    // Reset form
    setFormData({
      type: 'post',
      prompt: '',
      tone: 'professional',
      platform: 'instagram'
    })
    setGeneratedContent('')
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedContent)
      // You could show a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card-default">
        <div className="flex items-center space-x-3 mb-6">
          <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">AI Content Creator</h1>
            <p className="text-text-secondary">Generate engaging content with AI assistance</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Content Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="input-default"
              >
                {contentTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Platform
              </label>
              <select
                name="platform"
                value={formData.platform}
                onChange={handleChange}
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
                Tone
              </label>
              <select
                name="tone"
                value={formData.tone}
                onChange={handleChange}
                className="input-default"
              >
                {tones.map(tone => (
                  <option key={tone.value} value={tone.value}>
                    {tone.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Content Prompt
              </label>
              <textarea
                name="prompt"
                value={formData.prompt}
                onChange={handleChange}
                placeholder="Describe what content you want to create..."
                className="input-default h-32 resize-none"
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm bg-red-50 p-3 rounded-md">
                {error}
              </div>
            )}

            <button
              onClick={generateContent}
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate Content
                </>
              )}
            </button>
          </div>

          {/* Generated Content */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Generated Content</h3>
              {generatedContent && (
                <div className="flex space-x-2">
                  <button
                    onClick={copyToClipboard}
                    className="btn-ghost text-sm"
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy
                  </button>
                  <button
                    onClick={saveContent}
                    className="btn-outline text-sm"
                  >
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </button>
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 min-h-[300px] border-2 border-dashed border-gray-200">
              {generatedContent ? (
                <div className="whitespace-pre-wrap text-text-primary">
                  {generatedContent}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-text-secondary">
                  <div className="text-center">
                    <Sparkles className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>Your generated content will appear here</p>
                    <p className="text-sm mt-1">Fill out the form and click "Generate Content" to get started</p>
                  </div>
                </div>
              )}
            </div>

            {generatedContent && (
              <div className="flex space-x-3">
                <button
                  onClick={generateContent}
                  className="btn-ghost flex-1"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Regenerate
                </button>
                <button className="btn-outline flex-1">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="card-default">
        <h3 className="text-lg font-semibold text-text-primary mb-4">💡 Pro Tips</h3>
        <div className="grid sm:grid-cols-2 gap-4 text-sm text-text-secondary">
          <div>
            <strong className="text-text-primary">Be Specific:</strong> The more details you provide in your prompt, the better the generated content will be.
          </div>
          <div>
            <strong className="text-text-primary">Include Context:</strong> Mention your target audience, goals, or specific requirements.
          </div>
          <div>
            <strong className="text-text-primary">Try Different Tones:</strong> Experiment with various tones to find what resonates with your audience.
          </div>
          <div>
            <strong className="text-text-primary">Edit & Personalize:</strong> Use the generated content as a starting point and add your personal touch.
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentCreator
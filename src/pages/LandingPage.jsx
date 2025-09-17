import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Calendar, BarChart3, ArrowRight } from 'lucide-react'
import Button from '../components/Button'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-bg to-blue-50">
      {/* Header */}
      <header className="bg-surface shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">ContentSpark AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-text-secondary hover:text-text-primary">
              Sign In
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-text-primary mb-6">
            Effortless AI Content Creation & Scheduling for Creators
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
            Transform your content strategy with AI-powered generation, smart templates, and automated scheduling. 
            Perfect for solo creators and small teams looking to scale their social media presence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="flex items-center">
                Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-text-primary mb-4">
              Everything You Need to Create Amazing Content
            </h2>
            <p className="text-text-secondary">
              Powerful features designed to streamline your content creation workflow
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">AI Content Generation</h3>
              <p className="text-text-secondary text-sm">
                Generate engaging posts, captions, and scripts with advanced AI technology
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Brand Management</h3>
              <p className="text-text-secondary text-sm">
                Maintain consistent branding with custom templates and brand kits
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Smart Scheduling</h3>
              <p className="text-text-secondary text-sm">
                Automate posting across multiple platforms with intelligent timing
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Performance Analytics</h3>
              <p className="text-text-secondary text-sm">
                Track engagement and optimize your content strategy with detailed insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to Transform Your Content Strategy?
          </h2>
          <p className="text-blue-100 mb-8">
            Join thousands of creators who are already saving time and growing their audience with ContentSpark AI
          </p>
          <Link to="/signup">
            <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-gray-50">
              Start Your Free Trial Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-text-secondary">
          <p>&copy; 2024 ContentSpark AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
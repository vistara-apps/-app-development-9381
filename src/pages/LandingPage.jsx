import React from 'react'
import { Sparkles, Zap, Calendar, BarChart3, ArrowRight, CheckCircle } from 'lucide-react'

function LandingPage({ onShowAuth }) {
  const features = [
    {
      icon: Sparkles,
      title: 'AI Content Generation',
      description: 'Generate engaging posts, captions, and scripts with advanced AI technology.'
    },
    {
      icon: Calendar,
      title: 'Automated Scheduling',
      description: 'Schedule and publish content across multiple platforms automatically.'
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track engagement and optimize your content strategy with detailed insights.'
    },
    {
      icon: Zap,
      title: 'Template Management',
      description: 'Access a library of professional templates and maintain brand consistency.'
    }
  ]

  const plans = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      features: [
        '50 AI-generated posts per month',
        'Basic templates library',
        '2 social media accounts',
        'Basic analytics'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: '$69',
      period: '/month',
      features: [
        '200 AI-generated posts per month',
        'Premium templates library',
        '10 social media accounts',
        'Advanced analytics',
        'Custom brand kits',
        'Priority support'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '$129',
      period: '/month',
      features: [
        'Unlimited AI-generated posts',
        'All templates and assets',
        'Unlimited social accounts',
        'Team collaboration',
        'White-label options',
        'Dedicated support'
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg to-accent/5">
      {/* Navigation */}
      <nav className="bg-surface/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-text-primary">ContentSpark AI</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={onShowAuth}
                className="btn-ghost"
              >
                Sign In
              </button>
              <button
                onClick={onShowAuth}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-text-primary mb-6">
              Effortless AI Content Creation & Scheduling
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
              Empower your content strategy with AI-powered generation, beautiful templates, 
              and automated scheduling. Perfect for solo creators and small teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onShowAuth}
                className="btn-primary text-lg px-8 py-4 flex items-center justify-center group"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-outline text-lg px-8 py-4">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Everything you need to scale your content
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Streamline your content creation process with powerful AI tools and automation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="card-default text-center group hover:shadow-lg transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-text-secondary">
              Choose the perfect plan for your content creation needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative ${
                  plan.popular ? 'card-featured scale-105' : 'card-default'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-text-primary">
                      {plan.price}
                    </span>
                    <span className="text-text-secondary ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onShowAuth}
                  className={`w-full ${
                    plan.popular ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  Start Free Trial
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to transform your content creation?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators who are scaling their content with AI
          </p>
          <button
            onClick={onShowAuth}
            className="bg-white text-primary px-8 py-4 rounded-md font-semibold text-lg hover:bg-gray-50 transition-colors"
          >
            Start Your Free Trial Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Sparkles className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">ContentSpark AI</span>
          </div>
          <div className="text-center text-text-secondary">
            <p>&copy; 2024 ContentSpark AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
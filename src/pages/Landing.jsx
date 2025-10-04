import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import { useToast } from '../contexts/ToastContext'
import { Lightbulb, TrendingUp, Target, DollarSign, ArrowRight, CheckCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardContent } from '../components/ui/Card'

const Landing = () => {
  const [email, setEmail] = useState('')
  const [niche, setNiche] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useUser()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleGetStarted = async (e) => {
    e.preventDefault()
    if (!email || !niche) {
      addToast({
        type: 'error',
        title: 'Missing Information',
        message: 'Please enter your email and select a niche.'
      })
      return
    }

    setIsLoading(true)
    try {
      await login(email, niche)
      addToast({
        type: 'success',
        title: 'Welcome to IdeaForge!',
        message: 'You have 1 free validation scan to get started.'
      })
      navigate('/dashboard')
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Something went wrong. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const features = [
    {
      icon: TrendingUp,
      title: 'Niche Trend Scanner',
      description: 'Daily digest of trending topics and emerging opportunities with revenue potential scores.'
    },
    {
      icon: Target,
      title: 'Instant Validation',
      description: 'Get a 0-100 validation score based on search volume, competition, and audience fit.'
    },
    {
      icon: Lightbulb,
      title: 'Smart Outliner',
      description: 'AI generates detailed product structures with competitive differentiation.'
    },
    {
      icon: DollarSign,
      title: 'Pricing Assistant',
      description: 'Data-backed pricing recommendations plus conversion-optimized copy hooks.'
    }
  ]

  const benefits = [
    'Save 5-10 hours of research per week',
    'Eliminate guesswork with data-driven insights',
    'Go from idea to outline in 5 minutes',
    'Price confidently with market data'
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center shadow-glow">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Validate, price, and outline your{' '}
              <span className="gradient-text">next digital product</span>{' '}
              in minutes
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              AI-powered validation tool that helps solopreneurs rapidly assess digital product ideas 
              using real market data, competitor analysis, and automated revenue scoring.
            </p>

            {/* CTA Form */}
            <form onSubmit={handleGetStarted} className="max-w-md mx-auto space-y-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
              <select
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                className="w-full h-12 rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">Select your niche</option>
                <option value="marketing">Marketing & Business</option>
                <option value="design">Design & Creative</option>
                <option value="development">Development & Tech</option>
                <option value="health">Health & Fitness</option>
                <option value="education">Education & Learning</option>
                <option value="productivity">Productivity & Tools</option>
                <option value="finance">Finance & Investing</option>
                <option value="other">Other</option>
              </select>
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full h-12"
                disabled={isLoading}
              >
                {isLoading ? 'Setting up...' : 'Start Free Validation'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            <p className="text-sm text-muted-foreground mt-4">
              Start with 1 free scan • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-card/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Solopreneurs Choose IdeaForge</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stop wasting time on products nobody wants. Get market validation before you build.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="pt-6">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-4" />
                  <p className="font-medium">{benefit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything You Need to Validate Ideas</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From trend discovery to pricing strategy, get all the insights you need in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center p-6 hover:shadow-glow/20 transition-all">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-card/20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Simple, Pay-As-You-Go Pricing</h2>
          <p className="text-muted-foreground mb-12">
            No subscriptions. No commitments. Pay only for the validations you need.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Single Scan</h3>
                <div className="text-3xl font-bold mb-4">$3</div>
                <p className="text-sm text-muted-foreground mb-6">Perfect for testing one idea</p>
                <ul className="text-sm space-y-2 text-left">
                  <li>• Complete validation report</li>
                  <li>• Competitor analysis</li>
                  <li>• Pricing recommendations</li>
                  <li>• Product outline</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 border-primary shadow-glow/30">
              <CardContent className="pt-6">
                <div className="bg-primary text-white text-xs px-2 py-1 rounded mb-2 inline-block">
                  Most Popular
                </div>
                <h3 className="font-semibold mb-2">5-Pack Bundle</h3>
                <div className="text-3xl font-bold mb-4">$15</div>
                <p className="text-sm text-muted-foreground mb-6">$3 per scan • Save $15</p>
                <ul className="text-sm space-y-2 text-left">
                  <li>• Everything in Single Scan</li>
                  <li>• Daily trend digests</li>
                  <li>• Priority support</li>
                  <li>• Export to PDF</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">15-Pack Bundle</h3>
                <div className="text-3xl font-bold mb-4">$40</div>
                <p className="text-sm text-muted-foreground mb-6">$2.67 per scan • Save $45</p>
                <ul className="text-sm space-y-2 text-left">
                  <li>• Everything in 5-Pack</li>
                  <li>• Advanced analytics</li>
                  <li>• Custom positioning hooks</li>
                  <li>• Lifetime access to reports</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
import React, { useState } from 'react'
import { useUser } from '../contexts/UserContext'
import { useToast } from '../contexts/ToastContext'
import { Target, ArrowLeft, Download, Save, TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import ScoreGauge from '../components/ui/ScoreGauge'
import Modal from '../components/ui/Modal'
import { generateMockValidation } from '../lib/utils'

const Validation = () => {
  const { user, useCredit } = useUser()
  const { addToast } = useToast()
  const [productTitle, setProductTitle] = useState('')
  const [productType, setProductType] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [showPaywall, setShowPaywall] = useState(false)

  const handleValidation = async (e) => {
    e.preventDefault()
    
    if (!productTitle || !productType) {
      addToast({
        type: 'error',
        title: 'Missing Information',
        message: 'Please enter a product title and select a type.'
      })
      return
    }

    if (user.scanCredits === 0) {
      setShowPaywall(true)
      return
    }

    setIsLoading(true)
    
    try {
      const validationData = await generateMockValidation(productTitle, productType)
      setResults(validationData)
      
      if (useCredit()) {
        addToast({
          type: 'success',
          title: 'Validation Complete!',
          message: 'Your product idea has been analyzed successfully.'
        })
      }
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Validation Failed',
        message: 'Something went wrong. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handlePurchaseCredits = (pack) => {
    // Simulate credit purchase
    addToast({
      type: 'success',
      title: 'Credits Added!',
      message: `${pack.credits} validation credits have been added to your account.`
    })
    setShowPaywall(false)
  }

  const creditPacks = [
    { name: 'Single Scan', price: '$3', credits: 1, popular: false },
    { name: '5-Pack Bundle', price: '$15', credits: 5, popular: true },
    { name: '15-Pack Bundle', price: '$40', credits: 15, popular: false }
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Analyzing Your Idea</h2>
          <div className="space-y-2 text-muted-foreground">
            <p>• Checking search volume...</p>
            <p>• Analyzing competition...</p>
            <p>• Calculating audience match...</p>
            <p>• Generating recommendations...</p>
          </div>
        </div>
      </div>
    )
  }

  if (results) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setResults(null)}
                className="p-2"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold">{productTitle}</h1>
                <p className="text-muted-foreground capitalize">{productType} Validation Report</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Save className="w-4 h-4 mr-2" />
                Save Report
              </Button>
              <Button variant="gradient">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Score Overview */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-center">
                  <ScoreGauge score={results.validationScore} size="large" />
                  <h3 className="text-2xl font-bold mt-4">Overall Validation Score</h3>
                  <p className="text-muted-foreground">
                    {results.validationScore >= 80 ? 'Excellent potential!' : 
                     results.validationScore >= 60 ? 'Good opportunity' : 
                     results.validationScore >= 40 ? 'Moderate potential' : 'Needs improvement'}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                      <span>Search Volume</span>
                    </div>
                    <span className="font-medium">{results.searchVolume.toLocaleString()}/month</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-orange-400" />
                      <span>Competition</span>
                    </div>
                    <span className="font-medium">{results.competitionScore}/100</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5 text-green-400" />
                      <span>Audience Match</span>
                    </div>
                    <span className="font-medium">{results.audienceMatchScore}/100</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-5 h-5 text-purple-400" />
                      <span>Recommended Price</span>
                    </div>
                    <span className="font-medium">${results.pricingSuggestion.recommended}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analysis */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Competitors */}
            <Card>
              <CardHeader>
                <CardTitle>Competitor Analysis</CardTitle>
                <CardDescription>Similar products in the market</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {results.competitors.map((competitor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <p className="font-medium">{competitor.name}</p>
                        <p className="text-sm text-muted-foreground">⭐ {competitor.rating}/5</p>
                      </div>
                      <span className="font-bold text-primary">{competitor.price}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle>Pricing Strategy</CardTitle>
                <CardDescription>Optimal price range for your product</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">
                      ${results.pricingSuggestion.recommended}
                    </div>
                    <p className="text-sm text-muted-foreground">Recommended Price</p>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div>
                      <span className="text-muted-foreground">Min: </span>
                      <span className="font-medium">${results.pricingSuggestion.min}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Max: </span>
                      <span className="font-medium">${results.pricingSuggestion.max}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Product Outline */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Generated Product Outline</CardTitle>
              <CardDescription>AI-generated structure for your {productType}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {results.outline.map((section, index) => (
                  <div key={index} className="border border-border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">{section.title}</h4>
                    {section.lessons && (
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <li key={lessonIndex}>{lesson}</li>
                        ))}
                      </ul>
                    )}
                    {section.content && (
                      <p className="text-sm text-muted-foreground">{section.content}</p>
                    )}
                    {section.description && (
                      <p className="text-sm text-muted-foreground">{section.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Positioning Angles */}
          <Card>
            <CardHeader>
              <CardTitle>Positioning & Marketing Angles</CardTitle>
              <CardDescription>Key hooks to differentiate your product</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {results.positioningAngles.map((angle, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <p className="text-sm">{angle}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Validate Your Product Idea</h1>
          <p className="text-muted-foreground">
            Get a comprehensive validation score in just 60 seconds
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
            <CardDescription>
              Tell us about your digital product idea
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleValidation} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Product Title *</label>
                <Input
                  type="text"
                  placeholder="e.g., Complete Guide to Instagram Marketing"
                  value={productTitle}
                  onChange={(e) => setProductTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Product Type *</label>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">Select product type</option>
                  <option value="course">Online Course</option>
                  <option value="ebook">eBook / Guide</option>
                  <option value="template">Templates / Tools</option>
                  <option value="software">Software / App</option>
                  <option value="membership">Membership Site</option>
                  <option value="coaching">Coaching Program</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Brief Description (Optional)</label>
                <textarea
                  placeholder="Provide any additional context about your product idea..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full h-24 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                disabled={!productTitle || !productType}
              >
                Analyze Idea • 1 Credit
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Credits remaining: {user?.scanCredits || 0}</p>
        </div>
      </div>

      {/* Paywall Modal */}
      <Modal isOpen={showPaywall} onClose={() => setShowPaywall(false)} className="max-w-2xl">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-center">Get More Validation Credits</h2>
          <p className="text-muted-foreground text-center mb-8">
            You've used all your free credits. Choose a pack to continue validating ideas.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {creditPacks.map((pack, index) => (
              <Card key={index} className={pack.popular ? 'border-primary shadow-glow/30' : ''}>
                <CardContent className="p-4 text-center">
                  {pack.popular && (
                    <div className="bg-primary text-white text-xs px-2 py-1 rounded mb-2 inline-block">
                      Popular
                    </div>
                  )}
                  <h3 className="font-semibold mb-2">{pack.name}</h3>
                  <div className="text-2xl font-bold mb-2">{pack.price}</div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {pack.credits} validation{pack.credits > 1 ? 's' : ''}
                  </p>
                  <Button
                    onClick={() => handlePurchaseCredits(pack)}
                    variant={pack.popular ? 'gradient' : 'outline'}
                    size="sm"
                    className="w-full"
                  >
                    Purchase
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center">
            All purchases are secure and processed via Stripe
          </p>
        </div>
      </Modal>
    </div>
  )
}

export default Validation
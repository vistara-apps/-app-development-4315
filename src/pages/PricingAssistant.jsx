import React, { useState } from 'react'
import { DollarSign, TrendingUp, Users, Target, Copy } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { useToast } from '../contexts/ToastContext'
import { delay } from '../lib/utils'

const PricingAssistant = () => {
  const [productTitle, setProductTitle] = useState('')
  const [productType, setProductType] = useState('')
  const [targetMarket, setTargetMarket] = useState('')
  const [deliveryFormat, setDeliveryFormat] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState(null)
  const { addToast } = useToast()

  const handleAnalyze = async (e) => {
    e.preventDefault()
    
    if (!productTitle || !productType) {
      addToast({
        type: 'error',
        title: 'Missing Information',
        message: 'Please enter a product title and select a type.'
      })
      return
    }

    setIsLoading(true)
    
    try {
      await delay(2500) // Simulate API processing
      
      setResults({
        recommendedPrice: 97,
        priceRange: { min: 47, max: 197 },
        marketAnalysis: {
          averagePrice: 89,
          competitors: [
            { name: 'Similar Product A', price: 67, audience: '10K followers' },
            { name: 'Similar Product B', price: 127, audience: '50K followers' },
            { name: 'Similar Product C', price: 87, audience: '25K followers' }
          ]
        },
        positioningAngles: [
          {
            angle: 'Value-Based Premium',
            description: 'Position as high-value solution with immediate ROI',
            copyHook: '"Get your investment back in the first week or your money back"',
            psychology: 'Authority + Guarantee'
          },
          {
            angle: 'Scarcity & Exclusivity',
            description: 'Limited availability for select individuals',
            copyHook: '"Only 50 spots available - Join the exclusive group"',
            psychology: 'Scarcity + Social Proof'
          },
          {
            angle: 'Problem-Solution Fit',
            description: 'Direct response to specific pain points',
            copyHook: '"Finally, a solution that actually works for busy professionals"',
            psychology: 'Pain Point + Relief'
          },
          {
            angle: 'Transformation Promise',
            description: 'Focus on the end result and transformation',
            copyHook: '"Go from struggling beginner to confident expert in 30 days"',
            psychology: 'Aspiration + Timeline'
          }
        ],
        pricingStrategy: {
          launchPrice: 67,
          earlyBird: 47,
          regular: 97,
          premium: 197
        }
      })
      
      addToast({
        type: 'success',
        title: 'Analysis Complete!',
        message: 'Your pricing strategy has been generated.'
      })
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Analysis Failed',
        message: 'Something went wrong. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    addToast({
      type: 'success',
      title: 'Copied!',
      message: 'Copy hook copied to clipboard.'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Analyzing Market Pricing</h2>
          <div className="space-y-2 text-muted-foreground">
            <p>• Researching competitor prices...</p>
            <p>• Analyzing market positioning...</p>
            <p>• Generating copy hooks...</p>
            <p>• Calculating optimal price points...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Pricing & Positioning Assistant</h1>
          <p className="text-muted-foreground">
            Get optimal pricing recommendations and conversion-optimized copy hooks
          </p>
        </div>

        {!results ? (
          // Input Form
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Product Information</CardTitle>
              <CardDescription>
                Tell us about your product for personalized pricing analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAnalyze} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Title *</label>
                  <Input
                    type="text"
                    placeholder="e.g., Advanced Email Marketing Masterclass"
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
                    <option value="coaching">Coaching Program</option>
                    <option value="membership">Membership Site</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Target Market</label>
                  <select
                    value={targetMarket}
                    onChange={(e) => setTargetMarket(e.target.value)}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select target market</option>
                    <option value="beginners">Beginners / New to topic</option>
                    <option value="intermediate">Intermediate users</option>
                    <option value="advanced">Advanced / Professionals</option>
                    <option value="business">Business owners</option>
                    <option value="students">Students / Academics</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Delivery Format</label>
                  <select
                    value={deliveryFormat}
                    onChange={(e) => setDeliveryFormat(e.target.value)}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select delivery format</option>
                    <option value="self-paced">Self-paced online</option>
                    <option value="cohort">Cohort-based course</option>
                    <option value="live">Live training sessions</option>
                    <option value="hybrid">Hybrid (recorded + live)</option>
                    <option value="download">Digital download</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  className="w-full"
                >
                  Analyze Pricing
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          // Results
          <div className="space-y-6">
            {/* Recommended Pricing */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Recommended Pricing</CardTitle>
                  <CardDescription>Based on market analysis and competitor research</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      ${results.recommendedPrice}
                    </div>
                    <p className="text-muted-foreground">Optimal price point</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-xl font-bold">${results.priceRange.min}</div>
                      <p className="text-sm text-muted-foreground">Minimum</p>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-xl font-bold">${results.priceRange.max}</div>
                      <p className="text-sm text-muted-foreground">Maximum</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Market Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      <div>
                        <div className="font-medium">${results.marketAnalysis.averagePrice}</div>
                        <div className="text-sm text-muted-foreground">Market Average</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-blue-400" />
                      <div>
                        <div className="font-medium">3 Competitors</div>
                        <div className="text-sm text-muted-foreground">Analyzed</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Target className="w-5 h-5 text-purple-400" />
                      <div>
                        <div className="font-medium">High Confidence</div>
                        <div className="text-sm text-muted-foreground">Price Range</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Competitor Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Competitor Analysis</CardTitle>
                <CardDescription>Similar products in your market</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {results.marketAnalysis.competitors.map((competitor, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h4 className="font-medium">{competitor.name}</h4>
                        <p className="text-sm text-muted-foreground">{competitor.audience}</p>
                      </div>
                      <div className="text-xl font-bold text-primary">${competitor.price}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Positioning Angles */}
            <Card>
              <CardHeader>
                <CardTitle>Positioning & Copy Hooks</CardTitle>
                <CardDescription>Ready-to-use marketing angles with psychological triggers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {results.positioningAngles.map((positioning, index) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-semibold">{positioning.angle}</h4>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {positioning.psychology}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{positioning.description}</p>
                      <div className="bg-muted/30 p-3 rounded-lg">
                        <div className="flex items-center justify-between">
                          <p className="italic text-sm">{positioning.copyHook}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(positioning.copyHook)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing Strategy */}
            <Card>
              <CardHeader>
                <CardTitle>Launch Strategy</CardTitle>
                <CardDescription>Recommended pricing tiers for different phases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-xl font-bold text-green-400">${results.pricingStrategy.earlyBird}</div>
                    <p className="text-sm font-medium">Early Bird</p>
                    <p className="text-xs text-muted-foreground">First 48 hours</p>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-xl font-bold text-blue-400">${results.pricingStrategy.launchPrice}</div>
                    <p className="text-sm font-medium">Launch Price</p>
                    <p className="text-xs text-muted-foreground">First week</p>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-xl font-bold text-primary">${results.pricingStrategy.regular}</div>
                    <p className="text-sm font-medium">Regular Price</p>
                    <p className="text-xs text-muted-foreground">Ongoing</p>
                  </div>
                  <div className="text-center p-4 border border-border rounded-lg">
                    <div className="text-xl font-bold text-orange-400">${results.pricingStrategy.premium}</div>
                    <p className="text-sm font-medium">Premium Tier</p>
                    <p className="text-xs text-muted-foreground">With bonuses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default PricingAssistant
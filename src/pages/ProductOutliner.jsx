import React, { useState } from 'react'
import { Lightbulb, Download, Copy, RefreshCw } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { useToast } from '../contexts/ToastContext'
import { generateOutline, delay } from '../lib/utils'

const ProductOutliner = () => {
  const [productTitle, setProductTitle] = useState('')
  const [productType, setProductType] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [mainGoal, setMainGoal] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [outline, setOutline] = useState(null)
  const { addToast } = useToast()

  const handleGenerate = async (e) => {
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
      await delay(2000) // Simulate AI processing
      const generatedOutline = generateOutline(productType)
      setOutline({
        title: productTitle,
        type: productType,
        audience: targetAudience,
        goal: mainGoal,
        structure: generatedOutline,
        differentiators: [
          'Practical, step-by-step approach',
          'Real-world examples and case studies',
          'Interactive templates and worksheets',
          'Beginner-friendly explanations',
          'Advanced tips for experienced users'
        ]
      })
      
      addToast({
        type: 'success',
        title: 'Outline Generated!',
        message: 'Your product structure has been created successfully.'
      })
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Generation Failed',
        message: 'Something went wrong. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyOutline = () => {
    const outlineText = outline.structure.map(section => {
      let text = `${section.title}\n`
      if (section.lessons) {
        text += section.lessons.map(lesson => `  - ${lesson}`).join('\n')
      } else if (section.content) {
        text += `  ${section.content}`
      } else if (section.description) {
        text += `  ${section.description}`
      }
      return text
    }).join('\n\n')

    navigator.clipboard.writeText(outlineText)
    addToast({
      type: 'success',
      title: 'Copied!',
      message: 'Outline copied to clipboard.'
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Generating Your Product Outline</h2>
          <div className="space-y-2 text-muted-foreground">
            <p>• Analyzing your product concept...</p>
            <p>• Structuring content modules...</p>
            <p>• Adding differentiation strategies...</p>
            <p>• Optimizing for engagement...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Smart Product Outliner</h1>
          <p className="text-muted-foreground">
            Generate detailed product structures with AI assistance
          </p>
        </div>

        {!outline ? (
          // Input Form
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
              <CardDescription>
                Tell us about your product and we'll create a comprehensive outline
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Product Title *</label>
                  <Input
                    type="text"
                    placeholder="e.g., Complete Social Media Marketing Course"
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
                    <option value="membership">Membership Site</option>
                    <option value="coaching">Coaching Program</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Target Audience</label>
                  <Input
                    type="text"
                    placeholder="e.g., Small business owners, New entrepreneurs"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Main Goal</label>
                  <textarea
                    placeholder="What should users achieve after completing your product?"
                    value={mainGoal}
                    onChange={(e) => setMainGoal(e.target.value)}
                    className="w-full h-24 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="gradient"
                  size="lg"
                  className="w-full"
                >
                  Generate Outline
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          // Generated Outline
          <div className="space-y-6">
            {/* Header with Actions */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">{outline.title}</h2>
                <p className="text-muted-foreground capitalize">{outline.type} Outline</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleCopyOutline}>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="ghost" onClick={() => setOutline(null)}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  New Outline
                </Button>
              </div>
            </div>

            {/* Product Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Product Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Target Audience</h4>
                    <p className="text-muted-foreground">{outline.audience || 'General audience'}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Main Goal</h4>
                    <p className="text-muted-foreground">{outline.goal || 'Educational content'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Structure */}
            <Card>
              <CardHeader>
                <CardTitle>Content Structure</CardTitle>
                <CardDescription>Your {outline.type} breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {outline.structure.map((section, index) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <h4 className="font-semibold mb-3">{section.title}</h4>
                      
                      {section.lessons && (
                        <div className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              <span className="text-sm">{lesson}</span>
                            </div>
                          ))}
                        </div>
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

            {/* Differentiation Strategies */}
            <Card>
              <CardHeader>
                <CardTitle>Competitive Differentiation</CardTitle>
                <CardDescription>Key angles to make your product stand out</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {outline.differentiators.map((diff, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                      <span className="text-sm">{diff}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductOutliner
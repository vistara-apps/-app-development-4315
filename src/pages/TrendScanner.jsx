import React, { useState, useEffect } from 'react'
import { TrendingUp, ArrowRight, MessageCircle, Twitter, Search, Calendar } from 'lucide-react'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'

const TrendScanner = () => {
  const [trends, setTrends] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading trends
    setTimeout(() => {
      setTrends([
        {
          topic: 'AI-Powered Content Creation',
          revenueScore: 89,
          source: 'Reddit',
          searchVolume: '12K',
          description: 'Growing interest in AI tools for content creators and marketers',
          keywords: ['AI content', 'automated writing', 'content generation'],
          discussions: 156,
          growth: '+23%'
        },
        {
          topic: 'Remote Work Productivity',
          revenueScore: 76,
          source: 'Google Trends',
          searchVolume: '8.5K',
          description: 'Increasing demand for productivity tools and systems for remote workers',
          keywords: ['remote productivity', 'work from home', 'digital organization'],
          discussions: 89,
          growth: '+15%'
        },
        {
          topic: 'Personal Finance for Gen Z',
          revenueScore: 82,
          source: 'Twitter',
          searchVolume: '15K',
          description: 'Young adults seeking financial education and investment guidance',
          keywords: ['Gen Z finance', 'investing basics', 'financial literacy'],
          discussions: 234,
          growth: '+31%'
        },
        {
          topic: 'Sustainable Living Guides',
          revenueScore: 67,
          source: 'Reddit',
          searchVolume: '6.2K',
          description: 'Growing awareness and demand for eco-friendly lifestyle content',
          keywords: ['sustainable living', 'eco-friendly', 'zero waste'],
          discussions: 78,
          growth: '+18%'
        }
      ])
      setIsLoading(false)
    }, 1500)
  }, [])

  const getSourceIcon = (source) => {
    switch (source) {
      case 'Reddit': return MessageCircle
      case 'Twitter': return Twitter
      default: return Search
    }
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-orange-400'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 animate-pulse">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Scanning Trending Topics...</h1>
            <p className="text-muted-foreground">
              Analyzing the latest trends and opportunities in your niche
            </p>
          </div>

          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </CardContent>
              </Card>
            ))}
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
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Niche Trend Scanner</h1>
          <p className="text-muted-foreground">
            Today's trending topics and opportunities in your niche
          </p>
          <div className="flex items-center justify-center space-x-2 mt-4 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Last updated: {new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {/* Trends List */}
        <div className="space-y-6">
          {trends.map((trend, index) => {
            const SourceIcon = getSourceIcon(trend.source)
            return (
              <Card key={index} className="hover:shadow-card-hover transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold">{trend.topic}</h3>
                        <div className={`text-2xl font-bold ${getScoreColor(trend.revenueScore)}`}>
                          {trend.revenueScore}
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-3">{trend.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {trend.keywords.map((keyword, keyIndex) => (
                          <span
                            key={keyIndex}
                            className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <SourceIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{trend.source}</span>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Search Volume</span>
                      <div className="font-medium">{trend.searchVolume}/month</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Discussions</span>
                      <div className="font-medium">{trend.discussions}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Growth</span>
                      <div className="font-medium text-green-400">{trend.growth}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="text-sm">
                        <span className="text-muted-foreground">Revenue Score: </span>
                        <span className={`font-bold ${getScoreColor(trend.revenueScore)}`}>
                          {trend.revenueScore}/100
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Validate This Idea
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Subscription CTA */}
        <Card className="mt-8 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Get Daily Trend Digests</h3>
            <p className="text-muted-foreground mb-4">
              Never miss a trending opportunity. Get personalized trend reports delivered to your inbox every morning.
            </p>
            <Button variant="gradient">
              Enable Daily Digests
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default TrendScanner
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import { TrendingUp, Target, Lightbulb, DollarSign, Plus, ArrowRight, CreditCard } from 'lucide-react'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'

const Dashboard = () => {
  const { user } = useUser()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/')
    }
  }, [user, navigate])

  if (!user) return null

  const features = [
    {
      icon: Target,
      title: 'Instant Validation',
      description: 'Get a comprehensive 0-100 validation score for any product idea',
      path: '/validation',
      color: 'from-blue-500 to-blue-600',
      action: 'Start Validation'
    },
    {
      icon: TrendingUp,
      title: 'Niche Trend Scanner',
      description: 'Discover trending topics and opportunities in your niche',
      path: '/trends',
      color: 'from-green-500 to-green-600',
      action: 'View Trends'
    },
    {
      icon: Lightbulb,
      title: 'Smart Product Outliner',
      description: 'Generate detailed product structures with AI assistance',
      path: '/outliner',
      color: 'from-purple-500 to-purple-600',
      action: 'Create Outline'
    },
    {
      icon: DollarSign,
      title: 'Pricing Assistant',
      description: 'Get optimal pricing recommendations and positioning angles',
      path: '/pricing',
      color: 'from-orange-500 to-orange-600',
      action: 'Analyze Pricing'
    }
  ]

  const recentScans = [
    { title: 'Marketing Course for Freelancers', score: 78, date: '2 days ago' },
    { title: 'Productivity Templates Bundle', score: 65, date: '1 week ago' }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">
            Ready to validate your next big idea? You have {user.scanCredits} scan credits available.
          </p>
        </div>

        {/* Credits Card */}
        <Card className="mb-8 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">Scan Credits</h3>
                  <p className="text-sm text-muted-foreground">
                    {user.scanCredits} credits remaining
                  </p>
                </div>
              </div>
              {user.scanCredits === 0 && (
                <Button variant="gradient">
                  Buy More Credits
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="hover:shadow-card-hover transition-all cursor-pointer group">
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => navigate(feature.path)}
                    variant="outline"
                    className="w-full group-hover:border-primary group-hover:text-primary transition-colors"
                  >
                    {feature.action}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Recent Scans */}
        {recentScans.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Validations</CardTitle>
              <CardDescription>Your latest product idea assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentScans.map((scan, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-medium">{scan.title}</h4>
                      <p className="text-sm text-muted-foreground">{scan.date}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{scan.score}</div>
                        <div className="text-xs text-muted-foreground">Score</div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Start CTA */}
        {user.scanCredits > 0 && (
          <div className="fixed bottom-6 right-6">
            <Button
              variant="gradient"
              size="lg"
              onClick={() => navigate('/validation')}
              className="shadow-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Quick Validation
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
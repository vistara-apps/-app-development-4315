import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Simulate API delays
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Mock data generators
export const generateMockValidation = async (productTitle, productType) => {
  await delay(3000) // Simulate API processing time
  
  const baseScore = Math.floor(Math.random() * 40) + 40 // 40-80 range
  const searchVolume = Math.floor(Math.random() * 5000) + 1000
  const competition = Math.floor(Math.random() * 60) + 20
  const audienceMatch = Math.floor(Math.random() * 30) + 60
  
  return {
    validationScore: baseScore,
    searchVolume,
    competitionScore: competition,
    audienceMatchScore: audienceMatch,
    pricingSuggestion: {
      min: Math.floor(Math.random() * 50) + 29,
      max: Math.floor(Math.random() * 100) + 99,
      recommended: Math.floor(Math.random() * 50) + 49
    },
    competitors: [
      { name: 'Competitor A', price: '$47', rating: 4.5 },
      { name: 'Competitor B', price: '$97', rating: 4.2 },
      { name: 'Competitor C', price: '$67', rating: 4.7 }
    ],
    outline: generateOutline(productType),
    positioningAngles: [
      'Focus on practical, actionable steps',
      'Emphasize quick wins and immediate results',
      'Target specific pain points in your niche',
      'Use social proof and case studies',
      'Create urgency with limited-time offers'
    ]
  }
}

export const generateOutline = (productType) => {
  const outlines = {
    course: [
      { title: 'Getting Started', lessons: ['Introduction', 'Setting Expectations', 'Tools Overview'] },
      { title: 'Foundation Building', lessons: ['Core Concepts', 'Best Practices', 'Common Mistakes'] },
      { title: 'Advanced Techniques', lessons: ['Pro Strategies', 'Case Studies', 'Optimization'] },
      { title: 'Implementation', lessons: ['Action Plan', 'Templates', 'Next Steps'] }
    ],
    ebook: [
      { title: 'Chapter 1: The Problem', content: 'Identify and understand the core issues' },
      { title: 'Chapter 2: The Solution', content: 'Present your unique approach' },
      { title: 'Chapter 3: Implementation', content: 'Step-by-step action plan' },
      { title: 'Chapter 4: Advanced Strategies', content: 'Pro tips and optimization' },
      { title: 'Chapter 5: Case Studies', content: 'Real-world examples and results' }
    ],
    template: [
      { title: 'Template Overview', description: 'How to use this template effectively' },
      { title: 'Customization Guide', description: 'Adapting to your specific needs' },
      { title: 'Best Practices', description: 'Tips for maximum effectiveness' },
      { title: 'Examples', description: 'Sample implementations and use cases' }
    ]
  }
  
  return outlines[productType] || outlines.course
}
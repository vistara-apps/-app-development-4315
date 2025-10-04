import { create } from 'zustand';

export const useUserStore = create((set, get) => ({
  user: {
    id: 'user-123',
    email: 'demo@ideaforge.ai',
    niche: 'Digital Marketing',
    scanCredits: 1,
    totalScans: 0,
  },
  
  ideaScans: [],
  
  trendDigests: [
    {
      id: 'trend-1',
      niche: 'Digital Marketing',
      trendingTopics: [
        { topic: 'AI Content Creation Tools', score: 92, source: 'Reddit' },
        { topic: 'TikTok Marketing for B2B', score: 87, source: 'Twitter' },
        { topic: 'Email Automation Templates', score: 84, source: 'Google Trends' },
        { topic: 'Conversion Rate Optimization', score: 79, source: 'Reddit' },
        { topic: 'Personal Branding Courses', score: 76, source: 'Twitter' },
      ],
      digestDate: new Date().toISOString(),
    }
  ],

  addScan: (scan) => set((state) => ({
    ideaScans: [scan, ...state.ideaScans],
    user: {
      ...state.user,
      scanCredits: Math.max(0, state.user.scanCredits - 1),
      totalScans: state.user.totalScans + 1,
    }
  })),

  addCredits: (credits) => set((state) => ({
    user: {
      ...state.user,
      scanCredits: state.user.scanCredits + credits,
    }
  })),

  updateUser: (updates) => set((state) => ({
    user: { ...state.user, ...updates }
  })),
}));
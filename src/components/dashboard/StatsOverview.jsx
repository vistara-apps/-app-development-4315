import React from 'react';
import { BarChart3, Target, DollarSign, TrendingUp } from 'lucide-react';
import { useUserStore } from '../../store/userStore';

const StatsOverview = () => {
  const { user, ideaScans } = useUserStore();

  const stats = [
    {
      icon: Target,
      label: 'Avg. Score',
      value: ideaScans.length > 0 
        ? Math.round(ideaScans.reduce((sum, scan) => sum + scan.validationScore, 0) / ideaScans.length)
        : 0,
      suffix: '/100',
      color: 'text-blue-400',
      bg: 'bg-blue-400/10'
    },
    {
      icon: TrendingUp,
      label: 'Ideas Scanned',
      value: user.totalScans,
      suffix: '',
      color: 'text-green-400',
      bg: 'bg-green-400/10'
    },
    {
      icon: DollarSign,
      label: 'Credits Left',
      value: user.scanCredits,
      suffix: '',
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10'
    }
  ];

  return (
    <div className="bg-surface rounded-xl p-6 border border-border">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-text">Stats Overview</h3>
          <p className="text-text-muted text-sm">Your validation journey</p>
        </div>
      </div>

      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-4 bg-surface-elevated rounded-lg border border-border"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-text-muted text-sm">{stat.label}</div>
                <div className="text-text font-semibold">
                  {stat.value}{stat.suffix}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-text-muted text-sm">Weekly Goal</span>
          <span className="text-text text-sm font-medium">{user.totalScans}/5</span>
        </div>
        <div className="w-full bg-surface-elevated rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min((user.totalScans / 5) * 100, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
import React from 'react';
import { TrendingUp, ExternalLink, Zap } from 'lucide-react';
import { useUserStore } from '../../store/userStore';

const TrendDigest = () => {
  const { trendDigests } = useUserStore();
  const latestDigest = trendDigests[0];

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-green-400/10 border-green-400/20';
    if (score >= 70) return 'bg-yellow-400/10 border-yellow-400/20';
    return 'bg-orange-400/10 border-orange-400/20';
  };

  return (
    <div className="bg-surface rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Daily Trend Digest</h3>
            <p className="text-text-muted text-sm">
              Trending in {latestDigest.niche} • Updated 2 hours ago
            </p>
          </div>
        </div>
        <button className="text-primary hover:text-primary-hover transition-colors">
          <ExternalLink className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        {latestDigest.trendingTopics.map((trend, index) => (
          <div 
            key={index}
            className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg border border-border hover:border-primary/30 transition-all duration-200 group cursor-pointer"
          >
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <div className="flex-1">
                  <h4 className="font-medium text-text group-hover:text-primary transition-colors">
                    {trend.topic}
                  </h4>
                  <p className="text-text-muted text-sm">Source: {trend.source}</p>
                </div>
                <div className={`px-3 py-1 rounded-full border ${getScoreBg(trend.score)}`}>
                  <span className={`text-sm font-semibold ${getScoreColor(trend.score)}`}>
                    {trend.score}
                  </span>
                </div>
              </div>
            </div>
            <Zap className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity ml-3" />
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <button className="w-full text-center text-primary hover:text-primary-hover font-medium text-sm transition-colors">
          View Full Digest →
        </button>
      </div>
    </div>
  );
};

export default TrendDigest;
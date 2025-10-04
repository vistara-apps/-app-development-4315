import React from 'react';
import { FileText, Calendar, BarChart3 } from 'lucide-react';
import { useUserStore } from '../../store/userStore';

const RecentScans = () => {
  const { ideaScans } = useUserStore();

  if (ideaScans.length === 0) {
    return (
      <div className="bg-surface rounded-xl p-6 border border-border">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">Recent Validations</h3>
            <p className="text-text-muted text-sm">Your validated ideas will appear here</p>
          </div>
        </div>

        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface-elevated rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-text-muted" />
          </div>
          <h4 className="text-text font-medium mb-2">No validations yet</h4>
          <p className="text-text-muted text-sm mb-4">
            Start by validating your first digital product idea
          </p>
          <button className="text-primary hover:text-primary-hover font-medium text-sm">
            Validate Your First Idea →
          </button>
        </div>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-surface rounded-xl p-6 border border-border">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-text">Recent Validations</h3>
          <p className="text-text-muted text-sm">{ideaScans.length} idea{ideaScans.length !== 1 ? 's' : ''} validated</p>
        </div>
      </div>

      <div className="space-y-4">
        {ideaScans.map((scan) => (
          <div 
            key={scan.id}
            className="p-4 bg-surface-elevated rounded-lg border border-border hover:border-primary/30 transition-all duration-200 group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-text group-hover:text-primary transition-colors mb-1">
                  {scan.productTitle}
                </h4>
                <div className="flex items-center space-x-4 text-text-muted text-sm">
                  <span className="capitalize">{scan.productType}</span>
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(scan.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${getScoreColor(scan.validationScore)}`}>
                  {scan.validationScore}
                </div>
                <div className="text-text-muted text-xs">Score</div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-text-muted">Search Volume</div>
                <div className="font-medium text-text">{scan.searchVolume.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-text-muted">Competition</div>
                <div className="font-medium text-text">{scan.competitionScore}/100</div>
              </div>
              <div>
                <div className="text-text-muted">Audience Match</div>
                <div className="font-medium text-text">{scan.audienceMatchScore}%</div>
              </div>
              <div>
                <div className="text-text-muted">Price Range</div>
                <div className="font-medium text-text">{scan.pricingSuggestion}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentScans;
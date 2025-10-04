import React from 'react';
import WelcomeSection from './dashboard/WelcomeSection';
import TrendDigest from './dashboard/TrendDigest';
import RecentScans from './dashboard/RecentScans';
import StatsOverview from './dashboard/StatsOverview';
import QuickActions from './dashboard/QuickActions';

const Dashboard = ({ onValidateIdea }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content - Left Side */}
        <div className="lg:col-span-8 space-y-6">
          <WelcomeSection onValidateIdea={onValidateIdea} />
          <TrendDigest />
          <RecentScans />
        </div>

        {/* Sidebar - Right Side */}
        <div className="lg:col-span-4 space-y-6">
          <StatsOverview />
          <QuickActions onValidateIdea={onValidateIdea} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
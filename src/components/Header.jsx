import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Lightbulb, Sparkles } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const Header = ({ onValidateIdea }) => {
  const { user } = useUserStore();

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">IdeaForge</h1>
              <p className="text-xs text-text-muted">Validate & Build Better</p>
            </div>
          </div>

          {/* Stats */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-text">{user.scanCredits}</div>
              <div className="text-xs text-text-muted">Credits</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text">{user.totalScans}</div>
              <div className="text-xs text-text-muted">Scans</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onValidateIdea}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity shadow-glow"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Validate Idea
            </button>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
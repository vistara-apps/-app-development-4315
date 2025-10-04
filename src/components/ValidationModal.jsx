import React, { useState } from 'react';
import { X, Loader2, BarChart3, Users, DollarSign, Target } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import ScoreGauge from './validation/ScoreGauge';
import OutlineSection from './validation/OutlineSection';

const ValidationModal = ({ onClose }) => {
  const [step, setStep] = useState('form'); // form, loading, results
  const [formData, setFormData] = useState({
    productTitle: '',
    productType: 'course',
    description: ''
  });
  const [results, setResults] = useState(null);
  const { addScan } = useUserStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStep('loading');

    // Simulate API call with realistic timing
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate mock results based on input
    const mockResults = {
      id: `scan-${Date.now()}`,
      productTitle: formData.productTitle,
      productType: formData.productType,
      validationScore: Math.floor(Math.random() * 40) + 60, // 60-100 range
      searchVolume: Math.floor(Math.random() * 50000) + 10000,
      competitionScore: Math.floor(Math.random() * 30) + 40,
      audienceMatchScore: Math.floor(Math.random() * 25) + 75,
      pricingSuggestion: formData.productType === 'course' ? '$97-$197' : 
                        formData.productType === 'ebook' ? '$29-$49' : '$15-$39',
      outline: generateOutline(formData.productType, formData.productTitle),
      positioningAngles: generatePositioning(formData.productTitle),
      createdAt: new Date().toISOString()
    };

    setResults(mockResults);
    addScan(mockResults);
    setStep('results');
  };

  const generateOutline = (type, title) => {
    const outlines = {
      course: [
        { title: 'Introduction & Welcome', lessons: ['Course overview', 'Setting expectations', 'Quick wins'] },
        { title: 'Foundation Building', lessons: ['Core concepts', 'Essential tools', 'Best practices'] },
        { title: 'Advanced Strategies', lessons: ['Pro techniques', 'Case studies', 'Troubleshooting'] },
        { title: 'Implementation', lessons: ['Action planning', 'Resource templates', 'Next steps'] }
      ],
      ebook: [
        { title: 'Introduction', content: 'Setting the stage and expectations' },
        { title: 'The Problem', content: 'Identifying and understanding the challenge' },
        { title: 'The Solution Framework', content: 'Step-by-step methodology' },
        { title: 'Real-World Examples', content: 'Case studies and success stories' },
        { title: 'Implementation Guide', content: 'Practical action steps' },
        { title: 'Resources & Tools', content: 'Helpful links and templates' }
      ],
      template: [
        { title: 'Getting Started', content: 'How to use this template effectively' },
        { title: 'Core Components', content: 'Essential elements and structure' },
        { title: 'Customization Guide', content: 'Adapting to your specific needs' },
        { title: 'Best Practices', content: 'Pro tips for maximum impact' }
      ]
    };
    return outlines[type] || outlines.course;
  };

  const generatePositioning = (title) => [
    `The complete ${title.toLowerCase()} system that gets results in 30 days`,
    `From beginner to expert: Master ${title.toLowerCase()} step-by-step`,
    `The proven ${title.toLowerCase()} framework used by top performers`,
    `Skip the trial and error: Fast-track your ${title.toLowerCase()} success`
  ];

  const loadingSteps = [
    'Analyzing search volume...',
    'Checking competition density...',
    'Evaluating audience match...',
    'Calculating price optimization...',
    'Generating product outline...'
  ];

  const [currentLoadingStep, setCurrentLoadingStep] = useState(0);

  React.useEffect(() => {
    if (step === 'loading') {
      const interval = setInterval(() => {
        setCurrentLoadingStep(prev => (prev + 1) % loadingSteps.length);
      }, 600);
      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl border border-border w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text">
            {step === 'form' && 'Validate Your Idea'}
            {step === 'loading' && 'Analyzing Your Idea'}
            {step === 'results' && 'Validation Results'}
          </h2>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-elevated transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Product Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.productTitle}
                  onChange={(e) => setFormData(prev => ({ ...prev, productTitle: e.target.value }))}
                  className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-text placeholder-text-muted focus:border-primary focus:outline-none"
                  placeholder="e.g., Complete Email Marketing Mastery Course"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Product Type *
                </label>
                <select
                  required
                  value={formData.productType}
                  onChange={(e) => setFormData(prev => ({ ...prev, productType: e.target.value }))}
                  className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-text focus:border-primary focus:outline-none"
                >
                  <option value="course">Online Course</option>
                  <option value="ebook">E-book</option>
                  <option value="template">Template/Toolkit</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Brief Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-text placeholder-text-muted focus:border-primary focus:outline-none resize-none"
                  placeholder="What problem does this solve? Who is it for?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-glow"
              >
                Analyze Idea
              </button>
            </form>
          )}

          {step === 'loading' && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">
                {loadingSteps[currentLoadingStep]}
              </h3>
              <p className="text-text-muted">This may take a few moments</p>
              
              <div className="mt-8 w-full bg-surface-elevated rounded-full h-2">
                <div className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500 animate-pulse"
                     style={{ width: `${((currentLoadingStep + 1) / loadingSteps.length) * 100}%` }}>
                </div>
              </div>
            </div>
          )}

          {step === 'results' && results && (
            <div className="space-y-8">
              {/* Score Overview */}
              <div className="text-center">
                <ScoreGauge score={results.validationScore} />
                <h3 className="text-2xl font-bold text-text mt-4 mb-2">
                  {results.productTitle}
                </h3>
                <p className="text-text-muted capitalize">{results.productType}</p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-surface-elevated rounded-lg border border-border text-center">
                  <BarChart3 className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text">{results.searchVolume.toLocaleString()}</div>
                  <div className="text-text-muted text-sm">Monthly Searches</div>
                </div>
                <div className="p-4 bg-surface-elevated rounded-lg border border-border text-center">
                  <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text">{results.competitionScore}/100</div>
                  <div className="text-text-muted text-sm">Competition</div>
                </div>
                <div className="p-4 bg-surface-elevated rounded-lg border border-border text-center">
                  <Users className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text">{results.audienceMatchScore}%</div>
                  <div className="text-text-muted text-sm">Audience Match</div>
                </div>
                <div className="p-4 bg-surface-elevated rounded-lg border border-border text-center">
                  <DollarSign className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text">{results.pricingSuggestion}</div>
                  <div className="text-text-muted text-sm">Price Range</div>
                </div>
              </div>

              {/* Product Outline */}
              <OutlineSection outline={results.outline} productType={results.productType} />

              {/* Positioning Angles */}
              <div className="bg-surface-elevated rounded-lg p-6 border border-border">
                <h4 className="font-semibold text-text mb-4">Positioning Angles</h4>
                <div className="space-y-3">
                  {results.positioningAngles.map((angle, index) => (
                    <div key={index} className="p-3 bg-surface rounded border border-border">
                      <p className="text-text">{angle}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  Export Full Report
                </button>
                <button 
                  onClick={onClose}
                  className="flex-1 py-3 bg-surface-elevated border border-border text-text font-semibold rounded-lg hover:border-primary/30 transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ValidationModal;
import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BookOpen, FileText, Package } from 'lucide-react';

const OutlineSection = ({ outline, productType }) => {
  const [expandedSections, setExpandedSections] = useState(new Set([0]));

  const toggleSection = (index) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  const getIcon = () => {
    switch (productType) {
      case 'course': return BookOpen;
      case 'ebook': return FileText;
      case 'template': return Package;
      default: return BookOpen;
    }
  };

  const Icon = getIcon();

  return (
    <div className="bg-surface-elevated rounded-lg p-6 border border-border">
      <div className="flex items-center space-x-3 mb-6">
        <Icon className="w-6 h-6 text-primary" />
        <h4 className="font-semibold text-text">
          AI-Generated {productType === 'course' ? 'Course' : productType === 'ebook' ? 'E-book' : 'Template'} Outline
        </h4>
      </div>

      <div className="space-y-3">
        {outline.map((section, index) => (
          <div key={index} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(index)}
              className="w-full flex items-center justify-between p-4 bg-surface hover:bg-surface-elevated transition-colors text-left"
            >
              <span className="font-medium text-text">{section.title}</span>
              {expandedSections.has(index) ? (
                <ChevronDown className="w-5 h-5 text-text-muted" />
              ) : (
                <ChevronRight className="w-5 h-5 text-text-muted" />
              )}
            </button>
            
            {expandedSections.has(index) && (
              <div className="px-4 pb-4 bg-surface-elevated">
                {productType === 'course' && section.lessons ? (
                  <ul className="space-y-2">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <li key={lessonIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                        <span className="text-text-muted text-sm">{lesson}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-text-muted text-sm">{section.content}</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OutlineSection;
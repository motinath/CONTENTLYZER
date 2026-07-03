import React from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface SuggestionsProps {
  suggestions: Array<{
    priority: string;
    category: string;
    text: string;
  }>;
}

const Suggestions: React.FC<SuggestionsProps> = ({ suggestions }) => {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'medium':
        return <Info className="h-5 w-5 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      default:
        return <Info className="h-5 w-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 border-red-200';
      case 'medium':
        return 'bg-yellow-50 border-yellow-200';
      case 'low':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        Optimization Suggestions
      </h3>
      
      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div key={index} className={`p-4 rounded-lg border ${getPriorityColor(suggestion.priority)}`}>
            <div className="flex items-start space-x-3">
              {getPriorityIcon(suggestion.priority)}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-gray-900">{suggestion.category}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    suggestion.priority === 'high' ? 'bg-red-100 text-red-800' :
                    suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {suggestion.priority} priority
                  </span>
                </div>
                <p className="text-gray-700">{suggestion.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
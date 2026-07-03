import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

interface CategoryAnalysisProps {
  category: {
    title: string;
    score: number;
    details: Array<{
      item: string;
      status: string;
      points: number;
    }>;
  };
}

const CategoryAnalysis: React.FC<CategoryAnalysisProps> = ({ category }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-xl font-semibold text-gray-900">{category.title}</h4>
        <div className="text-2xl font-bold text-gray-900">{category.score}/100</div>
      </div>
      
      <div className="space-y-3">
        {category.details.map((detail, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {detail.status === '✓' ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className="text-gray-700">{detail.item}</span>
            </div>
            <div className="text-sm text-gray-500">{detail.points} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryAnalysis;
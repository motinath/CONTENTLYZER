import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ScoreCardProps {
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

const ScoreCard: React.FC<ScoreCardProps> = ({ category }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <TrendingUp className="h-5 w-5 text-green-600" />;
    if (score >= 60) return <Minus className="h-5 w-5 text-yellow-600" />;
    return <TrendingDown className="h-5 w-5 text-red-600" />;
  };

  return (
    <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg`}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-semibold text-gray-900">{category.title}</h4>
        {getScoreIcon(category.score)}
      </div>
      
      <div className="flex items-center justify-center mb-4">
        <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${getScoreBgColor(category.score)}`}>
          <span className={`text-2xl font-bold ${getScoreColor(category.score)}`}>
            {category.score}
          </span>
        </div>
      </div>
      
      <div className="space-y-2">
        {category.details.slice(0, 3).map((detail, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{detail.item}</span>
            <span className={detail.status === '✓' ? 'text-green-600' : 'text-red-600'}>
              {detail.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScoreCard;
import React from 'react';
import { 
  User, 
  ExternalLink, 
  TrendingUp, 
  Users, 
  MessageCircle, 
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  Hash,
  Eye
} from 'lucide-react';
import ScoreCard from './ScoreCard';
import CategoryAnalysis from './CategoryAnalysis';
import Suggestions from './Suggestions';

interface AuditResultsProps {
  data: {
    username: string;
    overall_score: number;
    profile_data: any;
    categories: any;
    suggestions: any[];
  };
}

const AuditResults: React.FC<AuditResultsProps> = ({ data }) => {
  const { username, overall_score, profile_data, categories, suggestions } = data;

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

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-8" id="audit-results">
      {/* Profile Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <img
              src={profile_data.profile_pic_url}
              alt={profile_data.full_name}
              className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-lg"
            />
            {profile_data.is_verified && (
              <CheckCircle className="absolute -bottom-1 -right-1 h-6 w-6 text-blue-500 bg-white rounded-full" />
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{profile_data.full_name}</h2>
              {profile_data.is_private && (
                <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                  <Eye className="h-3 w-3" />
                  <span>Private</span>
                </div>
              )}
            </div>
            <p className="text-gray-600 mb-2">@{profile_data.username}</p>
            <p className="text-gray-700 mb-4 leading-relaxed">{profile_data.biography}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3">
                <Users className="h-4 w-4 text-blue-600" />
                <div>
                  <div className="font-semibold text-gray-900">{formatNumber(profile_data.followers)}</div>
                  <div className="text-gray-600">Followers</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <div>
                  <div className="font-semibold text-gray-900">{formatNumber(profile_data.followees)}</div>
                  <div className="text-gray-600">Following</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3">
                <MessageCircle className="h-4 w-4 text-purple-600" />
                <div>
                  <div className="font-semibold text-gray-900">{profile_data.posts_count}</div>
                  <div className="text-gray-600">Posts</div>
                </div>
              </div>
              {profile_data.external_url && (
                <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3">
                  <ExternalLink className="h-4 w-4 text-orange-600" />
                  <div>
                    <a
                      href={profile_data.external_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:text-blue-700 truncate block"
                    >
                      Website
                    </a>
                    <div className="text-gray-600">External Link</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Overall Score */}
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full border-4 ${getScoreBgColor(overall_score)}`}>
          <div className="text-center">
            <div className={`text-4xl font-bold ${getScoreColor(overall_score)}`}>
              {overall_score}
            </div>
            <div className="text-sm text-gray-600">/ 100</div>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">
          SEO Audit Score
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          {overall_score >= 80 ? 'Excellent! Your profile is highly optimized for discovery and engagement.' :
           overall_score >= 60 ? 'Good foundation! Some key areas need improvement for better visibility.' :
           overall_score >= 40 ? 'Moderate optimization. Several important areas need attention.' :
           'Significant optimization needed. Focus on the high-priority suggestions below.'}
        </p>
      </div>

      {/* Category Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(categories).map(([key, category]: [string, any]) => (
          <ScoreCard key={key} category={category} />
        ))}
      </div>

      {/* Recent Posts Preview */}
      {profile_data.recent_posts && profile_data.recent_posts.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Posts Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {profile_data.recent_posts.slice(0, 3).map((post: any, index: number) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  {post.is_recent && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Recent</span>
                  )}
                </div>
                <p className="text-sm text-gray-700 mb-3 line-clamp-3">
                  {post.caption.substring(0, 100)}...
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1">
                      <TrendingUp className="h-3 w-3 text-red-500" />
                      <span>{formatNumber(post.likes)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MessageCircle className="h-3 w-3 text-blue-500" />
                      <span>{formatNumber(post.comments)}</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-purple-600">
                    <Hash className="h-3 w-3" />
                    <span>{post.hashtags.length}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Detailed Analysis */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900">Detailed Analysis</h3>
        {Object.entries(categories).map(([key, category]: [string, any]) => (
          <CategoryAnalysis key={key} category={category} />
        ))}
      </div>

      {/* Suggestions */}
      <Suggestions suggestions={suggestions} />
    </div>
  );
};

export default AuditResults;
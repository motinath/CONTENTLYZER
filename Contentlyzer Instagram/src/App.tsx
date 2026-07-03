import React, { useState } from 'react';
import { Search, Instagram, TrendingUp, Users, MessageCircle, ExternalLink, Download } from 'lucide-react';
import AuditForm from './components/AuditForm';
import AuditResults from './components/AuditResults';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [auditData, setAuditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAudit = async (username: string) => {
    setLoading(true);
    setError('');
    setAuditData(null);

    try {
      // Use Python FastAPI backend
      const response = await fetch(`http://localhost:8000/seo-report/${username}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `Server error: ${response.status}`);
      }

      const data = await response.json();
      setAuditData(data);
    } catch (err) {
      console.error('Audit error:', err);
      if (typeof err === 'object' && err !== null && 'message' in err && typeof (err as any).message === 'string') {
        if ((err as any).message.includes('fetch')) {
          setError('Unable to connect to the Python backend. Please make sure it\'s running on port 8000.');
        } else {
          setError((err as any).message || 'An unexpected error occurred');
        }
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    if (!auditData) return;
    
    // This will be implemented with jsPDF and html2canvas
    alert('PDF export feature will be implemented in Day 6!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                <Instagram className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  InstaSEO Audit Pro
                </h1>
                <p className="text-gray-600 text-sm">Real Instagram data • Python powered</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-4 w-4" />
                <span>Real-time Analysis</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>Growth Insights</span>
              </div>
              {auditData && (
                <button
                  onClick={handleExportPDF}
                  className="flex items-center space-x-1 bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Export PDF</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Real Instagram SEO Analysis
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get a comprehensive SEO audit of any public Instagram profile using real data 
            with our Python-powered scraping engine and advanced analytics.
          </p>
          <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Live Data</span>
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>FastAPI Backend</span>
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Instaloader Scraper</span>
            </span>
          </div>
        </div>

        {/* Audit Form */}
        <div className="mb-8">
          <AuditForm onAudit={handleAudit} loading={loading} />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center mb-8">
            <LoadingSpinner />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <div className="h-6 w-6 text-red-400 text-xl">⚠️</div>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-red-800 mb-2">Backend Connection Error</h3>
                <p className="text-sm text-red-700 mb-3">{error}</p>
                <div className="text-sm text-red-600">
                  <p className="mb-2"><strong>To fix this:</strong></p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Open a new terminal</li>
                    <li>Navigate to backend folder: <code className="bg-red-100 px-2 py-1 rounded">cd backend</code></li>
                    <li>Install dependencies: <code className="bg-red-100 px-2 py-1 rounded">pip install -r requirements.txt</code></li>
                    <li>Run server: <code className="bg-red-100 px-2 py-1 rounded">python main.py</code></li>
                    <li>Wait for "Application startup complete" message</li>
                    <li>Try the audit again</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {auditData && <AuditResults data={auditData} />}

        {/* Features Section */}
        {!auditData && !loading && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Advanced SEO Analysis Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Real Profile Data</h4>
                <p className="text-gray-600">
                  Live scraping of Instagram profiles using Python instaloader for accurate, up-to-date information.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Content Analysis</h4>
                <p className="text-gray-600">
                  Deep analysis of recent posts, hashtag usage, caption optimization, and engagement patterns.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">SEO Scoring</h4>
                <p className="text-gray-600">
                  Comprehensive 100-point scoring system with actionable insights and improvement suggestions.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-yellow-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Bio Optimization</h4>
                <p className="text-gray-600">
                  Analyze bio content, call-to-action presence, emoji usage, and keyword optimization.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <ExternalLink className="h-6 w-6 text-red-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Growth Metrics</h4>
                <p className="text-gray-600">
                  Follower-to-post ratios, engagement rates, and posting frequency analysis for growth insights.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Download className="h-6 w-6 text-indigo-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">PDF Export</h4>
                <p className="text-gray-600">
                  Download comprehensive SEO reports as professional PDF documents for sharing and tracking.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tech Stack Info */}
        <div className="mt-16 bg-white/60 backdrop-blur-sm rounded-xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Powered by Modern Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">⚛️</div>
              <h4 className="font-semibold text-gray-900">React</h4>
              <p className="text-sm text-gray-600">Frontend UI</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🐍</div>
              <h4 className="font-semibold text-gray-900">Python</h4>
              <p className="text-sm text-gray-600">FastAPI Backend</p>
            </div>
            <div>
              <div className="text-3xl mb-2">📱</div>
              <h4 className="font-semibold text-gray-900">Instaloader</h4>
              <p className="text-sm text-gray-600">Instagram Scraper</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎨</div>
              <h4 className="font-semibold text-gray-900">Tailwind</h4>
              <p className="text-sm text-gray-600">Styling</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Search, Zap, DollarSign, BarChart3, 
  Newspaper, Bell, Star, Settings, PieChart, Sparkles, 
  TrendingDown, ArrowRight, LogIn, AlertCircle, Menu, X 
} from 'lucide-react';
import { analyzeFinancialQuery, fetchMarketData, fetchFinancialNews } from '../services/geminiService';

const FinanceAIPlatform = () => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('search');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activePage, setActivePage] = useState('markets');
  const [marketData, setMarketData] = useState([]);
  const [newsItems, setNewsItems] = useState([]);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [watchlistOpen, setWatchlistOpen] = useState(false);

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [markets, news] = await Promise.all([
        fetchMarketData(),
        fetchFinancialNews()
      ]);
      setMarketData(markets);
      setNewsItems(news);
    } catch (err) {
      console.error('Failed to load initial data:', err);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await analyzeFinancialQuery(query);
      
      if (response.success) {
        setResult(response);
        setActiveTab('analysis');
      } else {
        setError(response.error || 'Failed to analyze query');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleExampleQuery = (exampleQuery) => {
    setQuery(exampleQuery);
    setTimeout(() => {
      handleSearch();
    }, 100);
  };

  // Example queries
  const exampleQueries = [
    "Latest Federal Reserve interest rate decision",
    "Tesla stock performance this week",
    "Cryptocurrency market trends today",
    "Tech sector earnings reports"
  ];

  // Alerts
  const alerts = [
    { 
      title: "What's happening with NVIDIA today?", 
      items: [
        'Bitcoin price prediction',
        'Best performing tech stocks this week',
        'Federal Reserve interest rate outlook'
      ] 
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-gray-100 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#0d1117] border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-1.5 rounded-lg">
            <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold text-white">FinanceAI</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setWatchlistOpen(!watchlistOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Star className="w-5 h-5 text-gray-400" />
          </button>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Left Sidebar - Desktop always visible, Mobile overlay */}
      <aside className={`
        fixed lg:static inset-0 z-40 lg:z-auto
        w-64 bg-[#0d1117] border-r border-gray-800 flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 -z-10"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="p-6 border-b border-gray-800 hidden lg:block">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-2 rounded-lg">
              <TrendingUp className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-white">FinanceAI</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button
            onClick={() => {
              setActivePage('search');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'search' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <Search className="w-5 h-5" />
            <span className="font-medium">New Search</span>
          </button>

          <button
            onClick={() => {
              setActivePage('markets');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'markets' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="font-medium">Markets</span>
          </button>

          <button
            onClick={() => {
              setActivePage('crypto');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'crypto' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <DollarSign className="w-5 h-5" />
            <span className="font-medium">Crypto</span>
          </button>

          <button
            onClick={() => {
              setActivePage('news');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'news' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <Newspaper className="w-5 h-5" />
            <span className="font-medium">News</span>
          </button>

          <button
            onClick={() => {
              setActivePage('screener');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'screener' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <PieChart className="w-5 h-5" />
            <span className="font-medium">Screener</span>
          </button>

          <button
            onClick={() => {
              setActivePage('watchlist');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activePage === 'watchlist' 
                ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' 
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
            }`}
          >
            <Star className="w-5 h-5" />
            <span className="font-medium">Watchlist</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-gray-300 hover:bg-gray-800/50 transition-all">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0">
        <div className="flex-1 overflow-y-auto">
          {/* Header - Hidden on mobile */}
          <header className="hidden lg:block bg-[#0d1117]/80 backdrop-blur-sm border-b border-gray-800 px-4 md:px-8 py-4 md:py-6 sticky top-0 z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Finance AI</h1>
                <p className="text-xs md:text-sm text-gray-400">Real-time market intelligence powered by AI</p>
              </div>
              <button className="flex items-center gap-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-teal-400 px-4 py-2 rounded-lg transition-all text-sm">
                <LogIn className="w-4 h-4" />
                <span className="font-medium">Sign In</span>
              </button>
            </div>
          </header>

          <div className="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
            {/* Search Section */}
            <div className="mb-6 md:mb-8">
              <div className="relative">
                <div className="bg-[#0d1117] border border-teal-500/30 rounded-xl p-1 shadow-lg shadow-teal-500/5">
                  <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3">
                    <Search className="w-4 h-4 md:w-5 md:h-5 text-teal-400 flex-shrink-0" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about markets, stocks, crypto..."
                      className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-sm md:text-base"
                      disabled={loading}
                    />
                    <button
                      onClick={handleSearch}
                      disabled={loading || !query.trim()}
                      className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-gray-700 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-medium px-3 md:px-6 py-2 rounded-lg transition-all flex items-center gap-2 text-sm md:text-base whitespace-nowrap"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span className="hidden sm:inline">Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>Ask AI</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-4 px-4 pb-2 border-t border-gray-800 pt-3 mt-2 overflow-x-auto">
                    <button
                      onClick={() => setActiveTab('search')}
                      className={`font-medium transition-all text-sm md:text-base whitespace-nowrap ${
                        activeTab === 'search' ? 'text-teal-400' : 'text-gray-500 hover:text-gray-400'
                      }`}
                    >
                      Search
                    </button>
                    <button
                      onClick={() => setActiveTab('analysis')}
                      className={`font-medium transition-all text-sm md:text-base whitespace-nowrap ${
                        activeTab === 'analysis' ? 'text-teal-400' : 'text-gray-500 hover:text-gray-400'
                      }`}
                    >
                      Analysis
                    </button>
                  </div>
                </div>
              </div>

              {/* Example Queries */}
              {!result && !loading && activeTab === 'search' && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {exampleQueries.map((example, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleExampleQuery(example)}
                      className="text-xs md:text-sm bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-gray-600 text-gray-400 hover:text-gray-300 px-2 md:px-3 py-1.5 rounded-lg transition-all"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 md:mb-8 bg-red-500/10 border border-red-500/30 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-400 font-medium mb-1 text-sm md:text-base">Analysis Error</p>
                  <p className="text-red-300/80 text-xs md:text-sm">{error}</p>
                  {error.includes('API key') && (
                    <p className="text-red-300/60 text-xs mt-2">
                      Please configure your VITE_GEMINI_API_KEY in the .env file
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Market Indices */}
            <div className="mb-6 md:mb-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                {marketData.map((market, idx) => (
                  <div key={idx} className="bg-[#0d1117] border border-gray-800 rounded-lg p-3 md:p-4 hover:border-gray-700 transition-all">
                    <div className="text-xs text-gray-500 mb-1">{market.name}</div>
                    <div className="text-xs md:text-sm font-medium text-gray-400 mb-2">{market.symbol}</div>
                    <div className="text-base md:text-lg font-bold text-white mb-1">{market.price}</div>
                    <div className={`text-xs md:text-sm font-medium flex items-center gap-1 ${market.positive ? 'text-green-400' : 'text-red-400'}`}>
                      {market.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span>{market.change}</span>
                      <span>{market.percent}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Area */}
            {activeTab === 'search' && !result && !loading && (
              <>
                {/* My Alerts */}
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg md:text-xl font-bold text-white">My Alerts</h2>
                    <span className="text-xs text-gray-500">Updated 3 min ago</span>
                  </div>
                  {alerts.map((alert, idx) => (
                    <div key={idx} className="bg-[#0d1117] border border-gray-800 rounded-lg p-4 md:p-5 hover:border-gray-700 transition-all">
                      <div className="flex items-start gap-3 mb-4">
                        <Bell className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm md:text-base font-semibold text-white mb-3">{alert.title}</h3>
                          <div className="space-y-2">
                            {alert.items.map((item, itemIdx) => (
                              <button
                                key={itemIdx}
                                onClick={() => handleExampleQuery(item)}
                                className="block w-full text-left text-xs md:text-sm text-gray-400 hover:text-teal-400 pl-3 border-l-2 border-gray-700 hover:border-teal-400 transition-all truncate"
                              >
                                {item}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Market Summary */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg md:text-xl font-bold text-white">Market Summary</h2>
                    <button className="text-xs md:text-sm text-teal-400 hover:text-teal-300 flex items-center gap-1">
                      <span>View all</span>
                      <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                    </button>
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    {newsItems.map((news, idx) => (
                      <div key={idx} className="bg-[#0d1117] border border-gray-800 rounded-lg p-4 md:p-5 hover:border-gray-700 transition-all cursor-pointer group">
                        <h3 className="text-sm md:text-base font-semibold text-white mb-2 group-hover:text-teal-400 transition-colors">{news.title}</h3>
                        <p className="text-xs md:text-sm text-gray-400 leading-relaxed mb-3">{news.description}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{news.source}</span>
                          <span>•</span>
                          <span>{news.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'analysis' && result && (
              <div className="space-y-4 md:space-y-6">
                <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-4 md:p-6">
                  <div className="flex items-start gap-3 mb-4 pb-4 border-b border-gray-800">
                    <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-2 rounded-lg flex-shrink-0">
                      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base md:text-lg font-bold text-white break-words">{result.query}</h3>
                      <p className="text-xs md:text-sm text-gray-500 mt-1">
                        Analysis generated {new Date(result.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="prose prose-invert max-w-none prose-sm md:prose-base">
                    <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                      {result.analysis}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setResult(null);
                      setQuery('');
                      setActiveTab('search');
                      setError(null);
                    }}
                    className="flex-1 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-white font-medium px-4 md:px-6 py-3 rounded-lg transition-all text-sm md:text-base"
                  >
                    New Search
                  </button>
                  <button
                    onClick={() => {
                      setQuery(result.query);
                      handleSearch();
                    }}
                    className="flex-1 sm:flex-initial bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 hover:border-teal-500/50 text-teal-400 font-medium px-4 md:px-6 py-3 rounded-lg transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                  >
                    <Zap className="w-4 h-4 md:w-5 md:h-5" />
                    <span>Refresh Analysis</span>
                  </button>
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-[#0d1117] border border-gray-800 rounded-lg p-6 md:p-8 animate-pulse">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-lg flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 md:h-4 bg-gray-800 rounded w-3/4"></div>
                    <div className="h-2 md:h-3 bg-gray-800/50 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 md:h-3 bg-gray-800 rounded"></div>
                  <div className="h-2 md:h-3 bg-gray-800 rounded w-5/6"></div>
                  <div className="h-2 md:h-3 bg-gray-800 rounded w-4/6"></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Watchlist (Desktop only or mobile overlay) */}
        <aside className={`
          fixed lg:static inset-y-0 right-0 z-40 lg:z-auto
          w-80 bg-[#0d1117] border-l border-gray-800 p-4 md:p-6
          transform transition-transform duration-300 ease-in-out
          ${watchlistOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}>
          {/* Close button for mobile */}
          <button
            onClick={() => setWatchlistOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {watchlistOpen && (
            <div 
              className="lg:hidden fixed inset-0 bg-black/50 -z-10"
              onClick={() => setWatchlistOpen(false)}
            />
          )}

          <div className="flex items-center gap-2 mb-6">
            <Star className="w-5 h-5 text-teal-400" />
            <h2 className="text-lg font-bold text-white">Watchlist</h2>
          </div>

          <div className="bg-[#0a0e1a] border border-gray-800 rounded-lg p-6 md:p-8 text-center">
            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-6 h-6 text-gray-600" />
            </div>
            <p className="text-sm text-gray-400 mb-4">Sign in to save your watchlists</p>
            <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium px-4 py-2.5 rounded-lg transition-all">
              Sign In
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default FinanceAIPlatform;
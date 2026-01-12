/**
 * Gemini API Service
 * Handles all API calls to Google Gemini with web search capabilities
 */

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyDCz2JXPENq8w46ZTvoVCCcVtSx6DP79NI';
const API_MODEL = import.meta.env.VITE_API_MODEL || 'gemini-2.5-flash';
const MAX_TOKENS = parseInt(import.meta.env.VITE_API_MAX_TOKENS) || 8000;

console.log('🔑 API Key loaded:', API_KEY ? 'YES ✅' : 'NO ❌');
console.log('🔑 Model:', API_MODEL);

/**
 * Validates API configuration
 */
export const validateApiConfig = () => {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('Gemini API key is not configured. Please set VITE_GEMINI_API_KEY in your .env file');
  }
  return true;
};

/**
 * Analyzes a financial query using Gemini with Google Search
 * @param {string} query - The user's financial query
 * @returns {Promise<Object>} Analysis result with query, analysis text, and timestamp
 */
export const analyzeFinancialQuery = async (query) => {
  try {
    validateApiConfig();

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${API_MODEL}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a financial news analyst. Search the web and analyze this query: "${query}"

Please provide:
1. **Latest News & Developments**: Current news and recent developments from web search
2. **Key Data Points**: Important numbers, prices, and statistics
3. **Market Analysis**: Expert insights and market implications
4. **Multiple Perspectives**: Different viewpoints on the topic

Search the web for current information. Format your response in clear sections with headers. Be comprehensive but concise.`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: MAX_TOKENS,
            topP: 0.95,
          },
          tools: [
            {
              googleSearch: {}
            }
          ]
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("API Error Response:", errorData);
      throw new Error(
        errorData.error?.message || 
        `API request failed with status ${response.status}`
      );
    }

    const data = await response.json();
    console.log("API Response:", data);
    
    // Extract text from Gemini response
    let fullResponse = '';
    
    if (data.candidates && data.candidates.length > 0) {
      const candidate = data.candidates[0];
      if (candidate.content && candidate.content.parts) {
        // Combine all text parts (ignore function calls)
        fullResponse = candidate.content.parts
          .filter(part => part.text) // Only text, not function calls
          .map(part => part.text)
          .join('\n\n');
      }
    }

    if (!fullResponse) {
      console.error("No text in response:", data);
      throw new Error("No response received from API");
    }

    return {
      query: query,
      analysis: fullResponse,
      timestamp: new Date().toISOString(),
      model: API_MODEL,
      success: true
    };

  } catch (error) {
    console.error("API Error:", error);
    
    // Return structured error
    return {
      query: query,
      analysis: null,
      timestamp: new Date().toISOString(),
      error: error.message,
      success: false
    };
  }
};

/**
 * Fetches latest market data (mock implementation - replace with real API)
 * In production, integrate with financial data APIs like Alpha Vantage, IEX Cloud, etc.
 */
export const fetchMarketData = async () => {
  // Mock data - replace with real API calls
  return [
    { name: 'US Markets', symbol: 'S&P 500', price: '$5,245.75', change: '+52.48', percent: '+0.95%', positive: true },
    { name: 'NASDAQ', symbol: 'COMP', price: '$16,742.39', change: '+165.21', percent: '+1.00%', positive: true },
    { name: 'Dow Jones', symbol: 'DJI', price: '$38,521.36', change: '+256.42', percent: '+0.67%', positive: true },
    { name: 'Bitcoin', symbol: 'BTC-USD', price: '$43,245.92', change: '-1,234.08', percent: '-2.78%', positive: false },
  ];
};

/**
 * Fetches latest financial news (mock implementation)
 * In production, integrate with news APIs like NewsAPI, Alpha Vantage News, etc.
 */
export const fetchFinancialNews = async () => {
  // Mock data - replace with real API calls
  return [
    {
      title: 'Tech Rally Continues Amid AI Optimism',
      description: 'Major technology stocks extended gains as artificial intelligence developments continued to drive investor enthusiasm across the sector.',
      time: '2 hours ago',
      source: 'Market Watch'
    },
    {
      title: 'Fed Minutes Signal Steady Rate Path',
      description: 'Federal Reserve meeting minutes indicate policymakers remain committed to maintaining current interest rates. Markets are pricing in potential rate cuts later this year.',
      time: '4 hours ago',
      source: 'Reuters'
    },
    {
      title: 'Energy Sector Sees Mixed Performance',
      description: 'Oil prices fluctuate amid geopolitical tensions while renewable energy stocks continue their upward trajectory on policy support.',
      time: '6 hours ago',
      source: 'Bloomberg'
    }
  ];
};

export default {
  analyzeFinancialQuery,
  fetchMarketData,
  fetchFinancialNews,
  validateApiConfig
};
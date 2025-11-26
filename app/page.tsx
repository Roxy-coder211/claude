'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Upload, FileText } from 'lucide-react';

export default function Home() {
  const [inputType, setInputType] = useState<'url' | 'text'>('text');
  const [profileUrl, setProfileUrl] = useState('');
  const [profileText, setProfileText] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAnalyze = async () => {
    if (!profileUrl && !profileText) return;

    setLoading(true);

    try {
      const data = inputType === 'url' ? { url: profileUrl } : { text: profileText };
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        sessionStorage.setItem('profileData', JSON.stringify(result.profile));
        sessionStorage.setItem('analysisData', JSON.stringify(result.analysis));
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Demo Mode Banner */}
        <div className="mb-6 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" />
            <div className="font-semibold">
              演示模式 (Demo Mode) - 无需 API 密钥即可体验所有功能
            </div>
          </div>
          <div className="text-center text-sm mt-1 opacity-90">
            All features work with simulated AI responses • 所有功能均使用模拟 AI 响应
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            LinkedIn Growth Optimizer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your LinkedIn profile into a founder authority magnet.
            Get instant AI-powered insights and optimizations.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
          {/* Input Type Toggle */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setInputType('text')}
              className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all ${
                inputType === 'text'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <FileText className="inline-block w-5 h-5 mr-2" />
              Paste Profile Text
            </button>
            <button
              onClick={() => setInputType('url')}
              className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all ${
                inputType === 'url'
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Upload className="inline-block w-5 h-5 mr-2" />
              LinkedIn URL
            </button>
          </div>

          {/* Input Fields */}
          {inputType === 'url' ? (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                placeholder="https://linkedin.com/in/yourprofile"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              <p className="mt-2 text-sm text-gray-500">
                Enter your LinkedIn profile URL to analyze
              </p>
            </div>
          ) : (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Information
              </label>
              <textarea
                value={profileText}
                onChange={(e) => setProfileText(e.target.value)}
                placeholder="Paste your LinkedIn profile information here...&#10;&#10;Include:&#10;- Headline&#10;- About section&#10;- Experience&#10;- Any other relevant information"
                rows={12}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-sm"
              />
              <p className="mt-2 text-sm text-gray-500">
                Copy and paste your profile content from LinkedIn
              </p>
            </div>
          )}

          {/* Sample Data Button */}
          <button
            onClick={() => {
              setInputType('text');
              setProfileText(`Headline: Founder & CEO at TechStart | Building AI-powered solutions | Ex-Google

About:
I'm a serial entrepreneur with 10+ years of experience building and scaling technology companies. Currently leading TechStart, where we're revolutionizing how businesses leverage AI. Previously led engineering teams at Google and founded two successful startups that reached Series B funding.

Passionate about helping other founders navigate the startup journey. I regularly share insights on product development, fundraising, and building high-performing teams.

Experience:
• Founder & CEO | TechStart | 2021 - Present
Led the company from idea to $5M ARR in 2 years. Built a team of 25 across engineering, product, and sales.

• Engineering Lead | Google | 2018 - 2021
Managed a team of 15 engineers building cloud infrastructure products used by Fortune 500 companies.

• Co-Founder | DataFlow | 2015 - 2018
Built and scaled a data analytics platform. Grew to 50+ enterprise clients and raised $8M in Series A funding.`);
            }}
            className="w-full mb-4 py-2 px-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-all"
          >
            Load Sample Profile
          </button>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={loading || (!profileUrl && !profileText)}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Analyzing Profile...
              </span>
            ) : (
              <>
                <Sparkles className="inline-block w-5 h-5 mr-2" />
                Analyze My Profile
              </>
            )}
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-blue-500 rounded-md"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Instant Analysis</h3>
            <p className="text-sm text-gray-600">
              Get modular cards with actionable insights in seconds
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Improvements</h3>
            <p className="text-sm text-gray-600">
              One-click optimization for every section of your profile
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-green-500 rounded"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Growth Tools</h3>
            <p className="text-sm text-gray-600">
              Content planner, post generator, and next actions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

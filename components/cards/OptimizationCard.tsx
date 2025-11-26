'use client';

import { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import BaseCard from './BaseCard';

interface OptimizationCardProps {
  title: string;
  icon: React.ReactNode;
  bullets: string[];
  score?: number;
  section: string;
  content: string;
  color?: 'blue' | 'purple' | 'green' | 'orange' | 'pink';
}

export default function OptimizationCard({
  title,
  icon,
  bullets,
  score,
  section,
  content,
  color = 'blue',
}: OptimizationCardProps) {
  const [improved, setImproved] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleImprove = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ section, content }),
      });

      const result = await response.json();
      if (result.success) {
        setImproved(result.improved);
      }
    } catch (error) {
      console.error('Failed to improve:', error);
      alert('Failed to generate improvement. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(improved);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <BaseCard title={title} icon={icon} color={color}>
      {/* Score Badge */}
      {score !== undefined && (
        <div className="mb-4">
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-orange-500'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-gray-700">{score}%</span>
          </div>
        </div>
      )}

      {/* Evaluation Bullets */}
      <ul className="space-y-2 mb-4">
        {bullets.map((bullet, index) => (
          <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-gray-400 mt-1">•</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Current Content Preview */}
      {!improved && (
        <div className="bg-gray-50 rounded-lg p-3 mb-4 text-sm text-gray-600 border border-gray-200">
          <div className="font-medium text-gray-700 mb-1">Current:</div>
          <div className="line-clamp-3">{content}</div>
        </div>
      )}

      {/* Improved Content */}
      {improved && (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 mb-4 border-2 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold text-green-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              AI-Optimized Version
            </div>
            <button
              onClick={handleCopy}
              className="text-sm px-3 py-1 bg-white rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span className="text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="text-sm text-gray-800 whitespace-pre-wrap">{improved}</div>
        </div>
      )}

      {/* Improve Button */}
      <button
        onClick={handleImprove}
        disabled={loading}
        className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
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
            Optimizing...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            {improved ? 'Generate New Version' : 'Improve with AI'}
          </>
        )}
      </button>
    </BaseCard>
  );
}

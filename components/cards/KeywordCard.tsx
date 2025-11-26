'use client';

import { Search, TrendingUp } from 'lucide-react';
import BaseCard from './BaseCard';

interface KeywordCardProps {
  keywords: string[];
  bullets: string[];
  score?: number;
}

export default function KeywordCard({ keywords, bullets, score }: KeywordCardProps) {
  const founderKeywords = ['founder', 'startup', 'entrepreneurship', 'venture', 'scaling', 'product-market fit', 'fundraising', 'saas', 'growth', 'innovation'];
  const missing = founderKeywords.filter(k => !keywords.some(uk => uk.toLowerCase().includes(k.toLowerCase())));

  return (
    <BaseCard title="Keyword Strength & Discoverability" icon={<Search className="w-5 h-5 text-orange-600" />} color="orange">
      {/* Score */}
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

      {/* Bullets */}
      <ul className="space-y-2 mb-4">
        {bullets.map((bullet, index) => (
          <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-gray-400 mt-1">•</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Current Keywords */}
      <div className="mb-4">
        <div className="text-sm font-semibold text-gray-700 mb-2">Your Keywords:</div>
        <div className="flex flex-wrap gap-2">
          {keywords.slice(0, 10).map((keyword, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* Missing Keywords */}
      {missing.length > 0 && (
        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <div className="text-sm font-semibold text-orange-800">Suggested Keywords to Add:</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {missing.slice(0, 6).map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white text-orange-700 rounded-full text-xs font-medium border border-orange-300"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </BaseCard>
  );
}

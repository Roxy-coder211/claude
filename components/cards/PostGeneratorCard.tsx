'use client';

import { useState } from 'react';
import { Sparkles, Copy, Check, MessageSquare } from 'lucide-react';
import BaseCard from './BaseCard';

const topicSuggestions = [
  'First customer story',
  'Biggest mistake as a founder',
  'Why I started my company',
  'Lessons from fundraising',
  'Product-market fit journey',
  'Building in public update',
];

export default function PostGeneratorCard() {
  const [topic, setTopic] = useState('');
  const [angle, setAngle] = useState('');
  const [generated, setGenerated] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;

    setLoading(true);
    try {
      const response = await fetch('/api/generate-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, angle }),
      });

      const result = await response.json();
      if (result.success) {
        setGenerated(result.content);
        setHashtags(result.hashtags);
      }
    } catch (error) {
      console.error('Failed to generate post:', error);
      alert('Failed to generate post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const fullPost = `${generated}\n\n${hashtags.join(' ')}`;
    await navigator.clipboard.writeText(fullPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <BaseCard title="AI Post Generator" icon={<MessageSquare className="w-5 h-5 text-purple-600" />} color="purple">
      <p className="text-sm text-gray-600 mb-4">
        Generate engaging LinkedIn posts instantly
      </p>

      {/* Topic Suggestions */}
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Quick Topics:</div>
        <div className="flex flex-wrap gap-2">
          {topicSuggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setTopic(suggestion)}
              className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium hover:bg-purple-200 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Input */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Post Topic
        </label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., My journey to finding product-market fit"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
        />
      </div>

      {/* Angle Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Angle (Optional)
        </label>
        <input
          type="text"
          value={angle}
          onChange={(e) => setAngle(e.target.value)}
          placeholder="e.g., Focus on the mistakes I made"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
        />
      </div>

      {/* Generated Post */}
      {generated && (
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 mb-4 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold text-purple-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Generated Post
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
          <div className="text-sm text-gray-800 whitespace-pre-wrap mb-3 bg-white rounded-lg p-3">
            {generated}
          </div>
          {hashtags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={loading || !topic}
        className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-medium rounded-xl hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Post
          </>
        )}
      </button>
    </BaseCard>
  );
}

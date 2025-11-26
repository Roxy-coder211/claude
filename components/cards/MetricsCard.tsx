'use client';

import { TrendingUp, Users, Eye, Heart } from 'lucide-react';
import BaseCard from './BaseCard';

interface MetricsCardProps {
  followers?: number;
  engagement?: number;
}

export default function MetricsCard({ followers = 0, engagement = 0 }: MetricsCardProps) {
  const estimatedReach = followers > 0 ? followers * 3.2 : 500;
  const estimatedEngagement = engagement > 0 ? engagement : 2.5;

  const growthTips = [
    'Post 3-5 times per week for consistent visibility',
    'Engage with 10-15 posts daily in your network',
    'Comment thoughtfully on industry leaders\' posts',
    'Share authentic founder stories and lessons',
  ];

  return (
    <BaseCard title="Growth Metrics Snapshot" icon={<TrendingUp className="w-5 h-5 text-blue-600" />} color="blue">
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-600" />
            <div className="text-xs text-gray-600">Followers</div>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {followers > 0 ? followers.toLocaleString() : '—'}
          </div>
          <div className="text-xs text-gray-500 mt-1">Current network</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-purple-600" />
            <div className="text-xs text-gray-600">Engagement</div>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {estimatedEngagement}%
          </div>
          <div className="text-xs text-gray-500 mt-1">Average rate</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-green-600" />
            <div className="text-xs text-gray-600">Est. Reach</div>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {estimatedReach.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500 mt-1">Per post</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <div className="text-xs text-gray-600">Growth Target</div>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {followers > 0 ? Math.round(followers * 1.5).toLocaleString() : '5K'}
          </div>
          <div className="text-xs text-gray-500 mt-1">90-day goal</div>
        </div>
      </div>

      {/* Growth Tips */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="font-semibold text-blue-800 mb-2 text-sm">Growth Acceleration Tips:</div>
        <ul className="space-y-1">
          {growthTips.map((tip, index) => (
            <li key={index} className="text-sm text-blue-700 flex items-start gap-2">
              <span className="text-blue-400 mt-1">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </BaseCard>
  );
}

'use client';

import { Calendar, Target } from 'lucide-react';
import BaseCard from './BaseCard';

const weeklyTopics = [
  { day: 'Monday', topic: 'Leadership Lesson', angle: 'Share a recent challenge and how you solved it' },
  { day: 'Tuesday', topic: 'Product Update', angle: 'What you\'re building and why it matters' },
  { day: 'Wednesday', topic: 'Founder Journey', angle: 'Behind-the-scenes story or milestone' },
  { day: 'Thursday', topic: 'Industry Insight', angle: 'Trend analysis or hot take in your space' },
  { day: 'Friday', topic: 'Team & Culture', angle: 'How you\'re building your company culture' },
];

export default function ContentPlannerCard() {
  return (
    <BaseCard title="Weekly Content Planner" icon={<Calendar className="w-5 h-5 text-green-600" />} color="green">
      <p className="text-sm text-gray-600 mb-4">
        A strategic posting schedule to build consistent authority
      </p>

      <div className="space-y-3">
        {weeklyTopics.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center text-xs font-bold">
                  {item.day.substring(0, 3)}
                </div>
                <div className="font-semibold text-gray-800">{item.topic}</div>
              </div>
              <Target className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-sm text-gray-600 pl-10">{item.angle}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="text-sm font-semibold text-blue-800 mb-1">Pro Tip:</div>
        <p className="text-sm text-blue-700">
          Post between 7-9 AM or 12-1 PM for maximum visibility. Engage with comments within the first hour.
        </p>
      </div>
    </BaseCard>
  );
}

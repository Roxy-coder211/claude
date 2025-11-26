'use client';

import { useState } from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';
import BaseCard from './BaseCard';

const defaultActions = [
  {
    id: 1,
    title: 'Update your headline with AI-optimized version',
    priority: 'high',
    impact: 'Immediate visibility boost',
  },
  {
    id: 2,
    title: 'Refresh your About section with founder story',
    priority: 'high',
    impact: 'Better connection with visitors',
  },
  {
    id: 3,
    title: 'Add quantifiable achievements to experience',
    priority: 'medium',
    impact: 'Credibility and authority',
  },
  {
    id: 4,
    title: 'Choose and upload new banner design',
    priority: 'medium',
    impact: 'Professional brand image',
  },
  {
    id: 5,
    title: 'Schedule your first post using the content planner',
    priority: 'high',
    impact: 'Start building consistent presence',
  },
  {
    id: 6,
    title: 'Engage with 10 posts in your industry today',
    priority: 'medium',
    impact: 'Network growth and visibility',
  },
];

export default function NextActionsCard() {
  const [actions, setActions] = useState(
    defaultActions.map(action => ({ ...action, completed: false }))
  );

  const toggleAction = (id: number) => {
    setActions(actions.map(action =>
      action.id === id ? { ...action, completed: !action.completed } : action
    ));
  };

  const completedCount = actions.filter(a => a.completed).length;
  const progress = (completedCount / actions.length) * 100;

  return (
    <BaseCard title="Next Actions" icon={<Target className="w-5 h-5 text-green-600" />} color="green">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Your Progress</span>
          <span className="text-sm font-semibold text-green-600">
            {completedCount}/{actions.length} completed
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Action Items */}
      <div className="space-y-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => toggleAction(action.id)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              action.completed
                ? 'bg-green-50 border-green-200'
                : 'bg-white border-gray-200 hover:border-green-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                {action.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <div className={`font-medium mb-1 ${
                  action.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                }`}>
                  {action.title}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    action.priority === 'high'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {action.priority === 'high' ? 'High Priority' : 'Medium Priority'}
                  </span>
                  <span className="text-xs text-gray-500">• {action.impact}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Completion Message */}
      {completedCount === actions.length && (
        <div className="mt-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 text-center">
          <div className="text-lg font-bold mb-1">🎉 All actions completed!</div>
          <div className="text-sm opacity-90">
            You&apos;re on your way to LinkedIn authority. Keep the momentum going!
          </div>
        </div>
      )}
    </BaseCard>
  );
}

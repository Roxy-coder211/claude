'use client';

import { ReactNode } from 'react';

interface BaseCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  color?: 'blue' | 'purple' | 'green' | 'orange' | 'pink';
}

const colorClasses = {
  blue: 'from-blue-500 to-blue-600',
  purple: 'from-purple-500 to-purple-600',
  green: 'from-green-500 to-green-600',
  orange: 'from-orange-500 to-orange-600',
  pink: 'from-pink-500 to-pink-600',
};

const iconBgClasses = {
  blue: 'bg-blue-100',
  purple: 'bg-purple-100',
  green: 'bg-green-100',
  orange: 'bg-orange-100',
  pink: 'bg-pink-100',
};

export default function BaseCard({ title, icon, children, color = 'blue' }: BaseCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className={`bg-gradient-to-r ${colorClasses[color]} px-6 py-4 flex items-center gap-3`}>
        {icon && (
          <div className={`${iconBgClasses[color]} w-10 h-10 rounded-lg flex items-center justify-center`}>
            {icon}
          </div>
        )}
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}

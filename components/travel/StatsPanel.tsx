'use client';

import { Globe, MapPin, FileText, Image, X, Download } from 'lucide-react';
import { TravelStats } from '@/types/travel';
import { exportData } from '@/lib/travelStorage';

interface StatsPanelProps {
  stats: TravelStats;
  onClose: () => void;
}

export default function StatsPanel({ stats, onClose }: StatsPanelProps) {
  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travel-diary-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const statItems = [
    {
      icon: Globe,
      label: '国家',
      value: stats.totalCountries,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MapPin,
      label: '城市',
      value: stats.totalCities,
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: FileText,
      label: '记录',
      value: stats.totalRecords,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Image,
      label: '照片',
      value: stats.totalPhotos,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="absolute top-4 right-4 z-[1000] w-72">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-3 flex items-center justify-between">
          <h2 className="font-semibold">旅行统计</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="p-4 grid grid-cols-2 gap-3">
          {statItems.map((item) => (
            <div
              key={item.label}
              className={`bg-gradient-to-br ${item.color} rounded-lg p-3 text-white`}
            >
              <item.icon className="w-5 h-5 mb-1 opacity-80" />
              <div className="text-2xl font-bold">{item.value}</div>
              <div className="text-xs opacity-80">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Countries List */}
        {stats.countriesVisited.length > 0 && (
          <div className="px-4 pb-4">
            <h3 className="text-sm font-medium text-slate-600 mb-2">去过的国家</h3>
            <div className="flex flex-wrap gap-1">
              {stats.countriesVisited.map((country) => (
                <span
                  key={country}
                  className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Export Button */}
        <div className="p-4 border-t">
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <Download className="w-4 h-4" />
            导出数据
          </button>
        </div>
      </div>
    </div>
  );
}

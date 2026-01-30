'use client';

import { useState, useEffect } from 'react';
import { MapPin, Calendar, Image, ChevronRight, ArrowLeft } from 'lucide-react';
import { TravelRecord, City } from '@/types/travel';
import { getTimelineRecords } from '@/lib/travelStorage';

interface TimelineViewProps {
  onBack: () => void;
  onViewRecord: (record: TravelRecord, city: City) => void;
}

export default function TimelineView({ onBack, onViewRecord }: TimelineViewProps) {
  const [records, setRecords] = useState<(TravelRecord & { city: City })[]>([]);

  useEffect(() => {
    setRecords(getTimelineRecords());
  }, []);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Group records by year and month
  const groupedRecords = records.reduce((acc, record) => {
    const date = new Date(record.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' });

    if (!acc[key]) {
      acc[key] = { label, records: [] };
    }
    acc[key].records.push(record);
    return acc;
  }, {} as Record<string, { label: string; records: (TravelRecord & { city: City })[] }>);

  const sortedKeys = Object.keys(groupedRecords).sort().reverse();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">时间线</h1>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="max-w-2xl mx-auto p-4">
        {records.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">还没有旅行记录</p>
            <p className="text-sm mt-2">开始记录你的旅行足迹吧</p>
          </div>
        ) : (
          <div className="space-y-8">
            {sortedKeys.map((key) => {
              const group = groupedRecords[key];
              return (
                <div key={key}>
                  <h2 className="text-lg font-semibold text-slate-700 mb-4 sticky top-16 bg-slate-50 py-2">
                    {group.label}
                  </h2>
                  <div className="space-y-4 relative">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-red-200" />

                    {group.records.map((record) => (
                      <div
                        key={record.id}
                        className="relative pl-12"
                      >
                        {/* Timeline dot */}
                        <div className="absolute left-2.5 top-4 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />

                        <div
                          onClick={() => onViewRecord(record, record.city)}
                          className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-slate-800">
                                {record.title}
                              </h3>
                              <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {record.city.name}, {record.city.country}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {formatDate(record.date)}
                                </span>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                          </div>

                          {record.content && (
                            <p className="text-sm text-slate-600 mt-3 line-clamp-2">
                              {record.content}
                            </p>
                          )}

                          {record.photos.length > 0 && (
                            <div className="flex gap-2 mt-3 overflow-x-auto">
                              {record.photos.slice(0, 4).map((photo) => (
                                <img
                                  key={photo.id}
                                  src={photo.dataUrl}
                                  alt={photo.caption || '旅行照片'}
                                  className="w-20 h-20 object-cover rounded shrink-0"
                                />
                              ))}
                              {record.photos.length > 4 && (
                                <div className="w-20 h-20 bg-slate-100 rounded shrink-0 flex items-center justify-center text-slate-500">
                                  <span className="flex items-center gap-1">
                                    <Image className="w-4 h-4" />
                                    +{record.photos.length - 4}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

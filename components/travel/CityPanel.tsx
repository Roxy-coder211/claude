'use client';

import { useState } from 'react';
import { X, Plus, MapPin, Calendar, Trash2, Edit2, ChevronRight, Image } from 'lucide-react';
import { City, TravelRecord } from '@/types/travel';
import { getCityRecords, deleteCity, deleteRecord } from '@/lib/travelStorage';

interface CityPanelProps {
  city: City;
  onClose: () => void;
  onAddRecord: () => void;
  onEditRecord: (record: TravelRecord) => void;
  onCityDeleted: () => void;
  onRecordDeleted: () => void;
}

export default function CityPanel({
  city,
  onClose,
  onAddRecord,
  onEditRecord,
  onCityDeleted,
  onRecordDeleted,
}: CityPanelProps) {
  const [records, setRecords] = useState<TravelRecord[]>(() => getCityRecords(city.id));
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null);

  const handleDeleteCity = () => {
    deleteCity(city.id);
    onCityDeleted();
    onClose();
  };

  const handleDeleteRecord = (recordId: string) => {
    deleteRecord(recordId);
    setRecords(records.filter(r => r.id !== recordId));
    setRecordToDelete(null);
    onRecordDeleted();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="absolute top-0 right-0 h-full w-96 bg-white shadow-xl z-[1000] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {city.name}
            </h2>
            <p className="text-white/80 text-sm mt-1">{city.country}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3 text-sm text-white/80">
          <Calendar className="w-4 h-4" />
          <span>首次访问: {formatDate(city.visitedAt)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-b flex gap-2">
        <button
          onClick={onAddRecord}
          className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          添加记录
        </button>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="删除城市"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Records List */}
      <div className="flex-1 overflow-y-auto">
        {records.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            <Image className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>还没有记录</p>
            <p className="text-sm mt-1">点击上方按钮添加你的旅行回忆</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {records.map((record) => (
              <div
                key={record.id}
                className="bg-slate-50 rounded-lg p-4 hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 truncate">
                      {record.title}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {formatDate(record.date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    <button
                      onClick={() => onEditRecord(record)}
                      className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setRecordToDelete(record.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {record.content && (
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                    {record.content}
                  </p>
                )}

                {record.photos.length > 0 && (
                  <div className="flex gap-2 mt-3 overflow-x-auto">
                    {record.photos.slice(0, 3).map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.dataUrl}
                        alt={photo.caption || '旅行照片'}
                        className="w-16 h-16 object-cover rounded shrink-0"
                      />
                    ))}
                    {record.photos.length > 3 && (
                      <div className="w-16 h-16 bg-slate-200 rounded shrink-0 flex items-center justify-center text-slate-500 text-sm">
                        +{record.photos.length - 3}
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => onEditRecord(record)}
                  className="flex items-center gap-1 text-sm text-red-500 mt-3 hover:text-red-600"
                >
                  查看详情
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete City Confirm Modal */}
      {showDeleteConfirm && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
          <div className="bg-white rounded-lg p-6 m-4 max-w-sm">
            <h3 className="text-lg font-semibold text-slate-800">确认删除</h3>
            <p className="text-slate-600 mt-2">
              确定要删除 {city.name} 吗？该城市下的所有记录也会被删除。
            </p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-slate-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleDeleteCity}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                删除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Record Confirm Modal */}
      {recordToDelete && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
          <div className="bg-white rounded-lg p-6 m-4 max-w-sm">
            <h3 className="text-lg font-semibold text-slate-800">确认删除</h3>
            <p className="text-slate-600 mt-2">确定要删除这条记录吗？</p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setRecordToDelete(null)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-slate-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDeleteRecord(recordToDelete)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

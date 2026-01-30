'use client';

import { MapPin, X, Check } from 'lucide-react';
import { CitySearchResult } from '@/types/travel';

interface AddCityDialogProps {
  city: CitySearchResult;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function AddCityDialog({ city, onConfirm, onCancel }: AddCityDialogProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[2000] p-4">
      <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden">
        <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <h2 className="text-lg font-semibold">添加城市</h2>
          </div>
        </div>

        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">{city.name}</h3>
          <p className="text-slate-500 mt-1">{city.country}</p>
          <p className="text-sm text-slate-400 mt-4">
            确认添加这个城市到你的旅行足迹？
          </p>
        </div>

        <div className="p-4 border-t flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-slate-50 transition-colors"
          >
            <X className="w-4 h-4" />
            取消
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <Check className="w-4 h-4" />
            确认添加
          </button>
        </div>
      </div>
    </div>
  );
}

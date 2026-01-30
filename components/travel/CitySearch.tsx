'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { searchCities } from '@/lib/cityDatabase';
import { CitySearchResult } from '@/types/travel';

interface CitySearchProps {
  onSelectCity: (city: CitySearchResult) => void;
  onClose: () => void;
}

export default function CitySearch({ onSelectCity, onClose }: CitySearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CitySearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (query.length >= 1) {
      const cities = searchCities(query, 10);
      setResults(cities);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelect = (city: CitySearchResult) => {
    onSelectCity(city);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="absolute top-4 left-4 z-[1000] w-80">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="flex items-center p-3 border-b">
          <Search className="w-5 h-5 text-slate-400 mr-2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索城市..."
            className="flex-1 outline-none text-slate-700"
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-100 rounded"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {results.length > 0 && (
          <div className="max-h-80 overflow-y-auto">
            {results.map((city, index) => (
              <button
                key={`${city.lat}-${city.lng}-${index}`}
                onClick={() => handleSelect(city)}
                className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors text-left"
              >
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <div>
                  <div className="font-medium text-slate-700">{city.name}</div>
                  <div className="text-sm text-slate-500">{city.country}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {query.length >= 1 && results.length === 0 && (
          <div className="p-4 text-center text-slate-500">
            未找到匹配的城市
          </div>
        )}
      </div>
    </div>
  );
}

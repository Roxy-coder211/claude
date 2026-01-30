'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { Search, Clock, BarChart3, Plus, Map } from 'lucide-react';
import { City, TravelRecord, TravelStats, ViewMode, CitySearchResult } from '@/types/travel';
import { getCities, addCity, getStats } from '@/lib/travelStorage';
import CitySearch from '@/components/travel/CitySearch';
import CityPanel from '@/components/travel/CityPanel';
import RecordForm from '@/components/travel/RecordForm';
import StatsPanel from '@/components/travel/StatsPanel';
import AddCityDialog from '@/components/travel/AddCityDialog';
import TimelineView from '@/components/travel/TimelineView';

// Dynamic import for map (SSR disabled)
const TravelMap = dynamic(() => import('@/components/travel/TravelMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-100">
      <div className="text-slate-500">加载地图中...</div>
    </div>
  ),
});

export default function TravelPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [cities, setCities] = useState<City[]>([]);
  const [stats, setStats] = useState<TravelStats | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [editingRecord, setEditingRecord] = useState<TravelRecord | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showRecordForm, setShowRecordForm] = useState(false);
  const [pendingCity, setPendingCity] = useState<CitySearchResult | null>(null);
  const [focusCity, setFocusCity] = useState<{ lat: number; lng: number; zoom: number } | null>(null);

  // Load data
  const loadData = useCallback(() => {
    setCities(getCities());
    setStats(getStats());
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Handle city selection from search
  const handleSelectCity = (cityResult: CitySearchResult) => {
    // Check if city already exists
    const existingCity = cities.find(
      c => c.lat === cityResult.lat && c.lng === cityResult.lng
    );

    if (existingCity) {
      // Focus on existing city
      setSelectedCity(existingCity);
      setFocusCity({ lat: existingCity.lat, lng: existingCity.lng, zoom: 10 });
    } else {
      // Ask to add new city
      setPendingCity(cityResult);
    }
    setShowSearch(false);
  };

  // Handle map click
  const handleMapClick = (lat: number, lng: number, nearestCity: CitySearchResult | null) => {
    if (nearestCity) {
      // Check if city already exists
      const existingCity = cities.find(
        c => c.lat === nearestCity.lat && c.lng === nearestCity.lng
      );

      if (existingCity) {
        setSelectedCity(existingCity);
      } else {
        setPendingCity(nearestCity);
      }
    }
  };

  // Handle city click on map
  const handleCityClick = (city: City) => {
    setSelectedCity(city);
  };

  // Add new city
  const handleAddCity = () => {
    if (!pendingCity) return;

    const newCity = addCity({
      name: pendingCity.name,
      country: pendingCity.country,
      countryCode: pendingCity.countryCode,
      lat: pendingCity.lat,
      lng: pendingCity.lng,
    });

    loadData();
    setSelectedCity(newCity);
    setFocusCity({ lat: newCity.lat, lng: newCity.lng, zoom: 10 });
    setPendingCity(null);
  };

  // Handle record saved
  const handleRecordSaved = () => {
    loadData();
    // Refresh city panel
    if (selectedCity) {
      const updatedCity = cities.find(c => c.id === selectedCity.id);
      if (updatedCity) {
        setSelectedCity({ ...updatedCity });
      }
    }
  };

  // View record from timeline
  const handleViewRecord = (record: TravelRecord, city: City) => {
    setSelectedCity(city);
    setEditingRecord(record);
    setShowRecordForm(true);
    setViewMode('map');
    setFocusCity({ lat: city.lat, lng: city.lng, zoom: 10 });
  };

  // Timeline View
  if (viewMode === 'timeline') {
    return (
      <TimelineView
        onBack={() => setViewMode('map')}
        onViewRecord={handleViewRecord}
      />
    );
  }

  // Map View
  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-3 shadow-lg z-[1001]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Map className="w-6 h-6" />
            <h1 className="text-xl font-bold">旅行足迹</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="搜索城市"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="时间线"
            >
              <Clock className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowStats(!showStats)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              title="统计"
            >
              <BarChart3 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Map Container */}
      <div className="flex-1 relative">
        <TravelMap
          cities={cities}
          onCityClick={handleCityClick}
          onMapClick={handleMapClick}
          selectedCityId={selectedCity?.id}
          focusCity={focusCity}
        />

        {/* Quick Add Button */}
        <button
          onClick={() => setShowSearch(true)}
          className="absolute bottom-6 right-6 z-[1000] bg-red-500 text-white p-4 rounded-full shadow-lg hover:bg-red-600 transition-colors"
          title="添加城市"
        >
          <Plus className="w-6 h-6" />
        </button>

        {/* Stats Indicator */}
        {stats && !showStats && stats.totalCities > 0 && (
          <button
            onClick={() => setShowStats(true)}
            className="absolute bottom-6 left-6 z-[1000] bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:shadow-xl transition-shadow"
          >
            <span className="text-2xl font-bold text-red-500">{stats.totalCities}</span>
            <span className="text-slate-600 text-sm">个城市</span>
          </button>
        )}

        {/* Search Panel */}
        {showSearch && (
          <CitySearch
            onSelectCity={handleSelectCity}
            onClose={() => setShowSearch(false)}
          />
        )}

        {/* Stats Panel */}
        {showStats && stats && (
          <StatsPanel stats={stats} onClose={() => setShowStats(false)} />
        )}

        {/* City Panel */}
        {selectedCity && !showRecordForm && (
          <CityPanel
            city={selectedCity}
            onClose={() => setSelectedCity(null)}
            onAddRecord={() => {
              setEditingRecord(null);
              setShowRecordForm(true);
            }}
            onEditRecord={(record) => {
              setEditingRecord(record);
              setShowRecordForm(true);
            }}
            onCityDeleted={loadData}
            onRecordDeleted={loadData}
          />
        )}

        {/* Add City Dialog */}
        {pendingCity && (
          <AddCityDialog
            city={pendingCity}
            onConfirm={handleAddCity}
            onCancel={() => setPendingCity(null)}
          />
        )}
      </div>

      {/* Record Form Modal */}
      {showRecordForm && selectedCity && (
        <RecordForm
          city={selectedCity}
          record={editingRecord}
          onClose={() => {
            setShowRecordForm(false);
            setEditingRecord(null);
          }}
          onSaved={handleRecordSaved}
        />
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import { City, CitySearchResult } from '@/types/travel';
import { findNearestCity } from '@/lib/cityDatabase';

// 自定义标记图标
const createIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 24px;
      height: 24px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

const visitedIcon = createIcon('#ef4444'); // 红色标记

interface MapClickHandlerProps {
  onMapClick: (lat: number, lng: number, nearestCity: CitySearchResult | null) => void;
}

function MapClickHandler({ onMapClick }: MapClickHandlerProps) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      const nearestCity = findNearestCity(lat, lng);
      onMapClick(lat, lng, nearestCity);
    },
  });
  return null;
}

interface MapCenterProps {
  center: [number, number] | null;
  zoom: number | null;
}

function MapCenter({ center, zoom }: MapCenterProps) {
  const map = useMap();

  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);

  return null;
}

interface TravelMapProps {
  cities: City[];
  onCityClick: (city: City) => void;
  onMapClick: (lat: number, lng: number, nearestCity: CitySearchResult | null) => void;
  selectedCityId?: string;
  focusCity?: { lat: number; lng: number; zoom: number } | null;
}

export default function TravelMap({
  cities,
  onCityClick,
  onMapClick,
  selectedCityId,
  focusCity
}: TravelMapProps) {
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    setMapReady(true);
  }, []);

  if (!mapReady) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100">
        <div className="text-slate-500">加载地图中...</div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[30, 105]}
      zoom={3}
      className="w-full h-full"
      style={{ background: '#f1f5f9' }}
      minZoom={2}
      maxZoom={18}
      worldCopyJump={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapClickHandler onMapClick={onMapClick} />

      {focusCity && (
        <MapCenter
          center={[focusCity.lat, focusCity.lng]}
          zoom={focusCity.zoom}
        />
      )}

      {cities.map((city) => (
        <Marker
          key={city.id}
          position={[city.lat, city.lng]}
          icon={visitedIcon}
          eventHandlers={{
            click: () => onCityClick(city),
          }}
        >
          <Popup>
            <div className="text-center">
              <div className="font-semibold">{city.name}</div>
              <div className="text-sm text-slate-500">{city.country}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

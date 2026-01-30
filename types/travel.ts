// 旅行足迹地图类型定义

export interface City {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  lat: number;
  lng: number;
  visitedAt: string; // ISO date string of first visit
}

export interface TravelRecord {
  id: string;
  cityId: string;
  title: string;
  date: string; // ISO date string
  content: string;
  photos: Photo[];
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  dataUrl: string; // Base64 encoded image
  caption?: string;
}

export interface TravelStats {
  totalCountries: number;
  totalCities: number;
  totalRecords: number;
  totalPhotos: number;
  countriesVisited: string[];
}

export interface TravelData {
  cities: City[];
  records: TravelRecord[];
  version: number; // For data migration
}

// 城市搜索结果
export interface CitySearchResult {
  name: string;
  country: string;
  countryCode: string;
  lat: number;
  lng: number;
  displayName: string;
}

// 视图模式
export type ViewMode = 'map' | 'timeline';

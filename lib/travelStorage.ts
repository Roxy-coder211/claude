// 旅行数据本地存储工具

import { City, TravelRecord, TravelData, TravelStats, Photo } from '@/types/travel';

const STORAGE_KEY = 'travel-map-diary';
const CURRENT_VERSION = 1;

// 生成唯一ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// 获取所有数据
export function getTravelData(): TravelData {
  if (typeof window === 'undefined') {
    return { cities: [], records: [], version: CURRENT_VERSION };
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return { cities: [], records: [], version: CURRENT_VERSION };
    }
    return JSON.parse(data);
  } catch {
    return { cities: [], records: [], version: CURRENT_VERSION };
  }
}

// 保存所有数据
export function saveTravelData(data: TravelData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// 获取所有城市
export function getCities(): City[] {
  return getTravelData().cities;
}

// 获取单个城市
export function getCity(cityId: string): City | undefined {
  return getCities().find(c => c.id === cityId);
}

// 添加城市
export function addCity(city: Omit<City, 'id' | 'visitedAt'>): City {
  const data = getTravelData();

  // 检查是否已存在
  const existing = data.cities.find(
    c => c.lat === city.lat && c.lng === city.lng
  );
  if (existing) {
    return existing;
  }

  const newCity: City = {
    ...city,
    id: generateId(),
    visitedAt: new Date().toISOString(),
  };

  data.cities.push(newCity);
  saveTravelData(data);
  return newCity;
}

// 删除城市（同时删除所有相关记录）
export function deleteCity(cityId: string): void {
  const data = getTravelData();
  data.cities = data.cities.filter(c => c.id !== cityId);
  data.records = data.records.filter(r => r.cityId !== cityId);
  saveTravelData(data);
}

// 获取所有记录
export function getRecords(): TravelRecord[] {
  return getTravelData().records;
}

// 获取城市的所有记录
export function getCityRecords(cityId: string): TravelRecord[] {
  return getRecords()
    .filter(r => r.cityId === cityId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// 获取单个记录
export function getRecord(recordId: string): TravelRecord | undefined {
  return getRecords().find(r => r.id === recordId);
}

// 添加记录
export function addRecord(record: Omit<TravelRecord, 'id' | 'createdAt' | 'updatedAt'>): TravelRecord {
  const data = getTravelData();
  const now = new Date().toISOString();

  const newRecord: TravelRecord = {
    ...record,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };

  data.records.push(newRecord);
  saveTravelData(data);
  return newRecord;
}

// 更新记录
export function updateRecord(recordId: string, updates: Partial<Omit<TravelRecord, 'id' | 'createdAt'>>): TravelRecord | null {
  const data = getTravelData();
  const index = data.records.findIndex(r => r.id === recordId);

  if (index === -1) return null;

  data.records[index] = {
    ...data.records[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  saveTravelData(data);
  return data.records[index];
}

// 删除记录
export function deleteRecord(recordId: string): void {
  const data = getTravelData();
  data.records = data.records.filter(r => r.id !== recordId);
  saveTravelData(data);
}

// 获取统计数据
export function getStats(): TravelStats {
  const data = getTravelData();
  const countries = [...new Set(data.cities.map(c => c.country))];

  const totalPhotos = data.records.reduce((sum, r) => sum + r.photos.length, 0);

  return {
    totalCountries: countries.length,
    totalCities: data.cities.length,
    totalRecords: data.records.length,
    totalPhotos,
    countriesVisited: countries,
  };
}

// 按时间线获取所有记录
export function getTimelineRecords(): (TravelRecord & { city: City })[] {
  const data = getTravelData();

  return data.records
    .map(record => {
      const city = data.cities.find(c => c.id === record.cityId);
      if (!city) return null;
      return { ...record, city };
    })
    .filter((r): r is TravelRecord & { city: City } => r !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// 导出数据
export function exportData(): string {
  const data = getTravelData();
  return JSON.stringify(data, null, 2);
}

// 导入数据
export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString) as TravelData;

    // 验证数据结构
    if (!Array.isArray(data.cities) || !Array.isArray(data.records)) {
      return false;
    }

    saveTravelData(data);
    return true;
  } catch {
    return false;
  }
}

// 图片处理：将文件转换为 base64
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// 创建照片对象
export async function createPhoto(file: File, caption?: string): Promise<Photo> {
  const dataUrl = await fileToBase64(file);
  return {
    id: generateId(),
    dataUrl,
    caption,
  };
}

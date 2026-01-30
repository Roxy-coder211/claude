// 世界主要城市数据库
import { CitySearchResult } from '@/types/travel';

// 主要城市列表（包含中文和英文名称）
export const worldCities: CitySearchResult[] = [
  // 中国
  { name: '北京', country: '中国', countryCode: 'CN', lat: 39.9042, lng: 116.4074, displayName: '北京, 中国' },
  { name: '上海', country: '中国', countryCode: 'CN', lat: 31.2304, lng: 121.4737, displayName: '上海, 中国' },
  { name: '广州', country: '中国', countryCode: 'CN', lat: 23.1291, lng: 113.2644, displayName: '广州, 中国' },
  { name: '深圳', country: '中国', countryCode: 'CN', lat: 22.5431, lng: 114.0579, displayName: '深圳, 中国' },
  { name: '杭州', country: '中国', countryCode: 'CN', lat: 30.2741, lng: 120.1551, displayName: '杭州, 中国' },
  { name: '成都', country: '中国', countryCode: 'CN', lat: 30.5728, lng: 104.0668, displayName: '成都, 中国' },
  { name: '重庆', country: '中国', countryCode: 'CN', lat: 29.4316, lng: 106.9123, displayName: '重庆, 中国' },
  { name: '西安', country: '中国', countryCode: 'CN', lat: 34.3416, lng: 108.9398, displayName: '西安, 中国' },
  { name: '南京', country: '中国', countryCode: 'CN', lat: 32.0603, lng: 118.7969, displayName: '南京, 中国' },
  { name: '苏州', country: '中国', countryCode: 'CN', lat: 31.2990, lng: 120.5853, displayName: '苏州, 中国' },
  { name: '武汉', country: '中国', countryCode: 'CN', lat: 30.5928, lng: 114.3055, displayName: '武汉, 中国' },
  { name: '天津', country: '中国', countryCode: 'CN', lat: 39.3434, lng: 117.3616, displayName: '天津, 中国' },
  { name: '青岛', country: '中国', countryCode: 'CN', lat: 36.0671, lng: 120.3826, displayName: '青岛, 中国' },
  { name: '大连', country: '中国', countryCode: 'CN', lat: 38.9140, lng: 121.6147, displayName: '大连, 中国' },
  { name: '厦门', country: '中国', countryCode: 'CN', lat: 24.4798, lng: 118.0894, displayName: '厦门, 中国' },
  { name: '昆明', country: '中国', countryCode: 'CN', lat: 25.0389, lng: 102.7183, displayName: '昆明, 中国' },
  { name: '丽江', country: '中国', countryCode: 'CN', lat: 26.8721, lng: 100.2299, displayName: '丽江, 中国' },
  { name: '三亚', country: '中国', countryCode: 'CN', lat: 18.2524, lng: 109.5120, displayName: '三亚, 中国' },
  { name: '拉萨', country: '中国', countryCode: 'CN', lat: 29.6500, lng: 91.1000, displayName: '拉萨, 中国' },
  { name: '香港', country: '中国', countryCode: 'HK', lat: 22.3193, lng: 114.1694, displayName: '香港, 中国' },
  { name: '澳门', country: '中国', countryCode: 'MO', lat: 22.1987, lng: 113.5439, displayName: '澳门, 中国' },
  { name: '台北', country: '中国台湾', countryCode: 'TW', lat: 25.0330, lng: 121.5654, displayName: '台北, 中国台湾' },
  { name: '长沙', country: '中国', countryCode: 'CN', lat: 28.2282, lng: 112.9388, displayName: '长沙, 中国' },
  { name: '哈尔滨', country: '中国', countryCode: 'CN', lat: 45.8038, lng: 126.5350, displayName: '哈尔滨, 中国' },
  { name: '沈阳', country: '中国', countryCode: 'CN', lat: 41.8057, lng: 123.4315, displayName: '沈阳, 中国' },
  { name: '郑州', country: '中国', countryCode: 'CN', lat: 34.7466, lng: 113.6253, displayName: '郑州, 中国' },
  { name: '济南', country: '中国', countryCode: 'CN', lat: 36.6512, lng: 117.1201, displayName: '济南, 中国' },
  { name: '福州', country: '中国', countryCode: 'CN', lat: 26.0745, lng: 119.2965, displayName: '福州, 中国' },
  { name: '合肥', country: '中国', countryCode: 'CN', lat: 31.8206, lng: 117.2272, displayName: '合肥, 中国' },
  { name: '南宁', country: '中国', countryCode: 'CN', lat: 22.8170, lng: 108.3665, displayName: '南宁, 中国' },
  { name: '贵阳', country: '中国', countryCode: 'CN', lat: 26.6470, lng: 106.6302, displayName: '贵阳, 中国' },
  { name: '兰州', country: '中国', countryCode: 'CN', lat: 36.0611, lng: 103.8343, displayName: '兰州, 中国' },
  { name: '乌鲁木齐', country: '中国', countryCode: 'CN', lat: 43.8256, lng: 87.6168, displayName: '乌鲁木齐, 中国' },
  { name: '敦煌', country: '中国', countryCode: 'CN', lat: 40.1420, lng: 94.6618, displayName: '敦煌, 中国' },
  { name: '桂林', country: '中国', countryCode: 'CN', lat: 25.2740, lng: 110.2900, displayName: '桂林, 中国' },
  { name: '张家界', country: '中国', countryCode: 'CN', lat: 29.1170, lng: 110.4790, displayName: '张家界, 中国' },
  { name: '黄山', country: '中国', countryCode: 'CN', lat: 29.7147, lng: 118.3378, displayName: '黄山, 中国' },
  { name: '九寨沟', country: '中国', countryCode: 'CN', lat: 33.2600, lng: 103.9200, displayName: '九寨沟, 中国' },

  // 日本
  { name: '东京', country: '日本', countryCode: 'JP', lat: 35.6762, lng: 139.6503, displayName: '东京, 日本' },
  { name: 'Tokyo', country: 'Japan', countryCode: 'JP', lat: 35.6762, lng: 139.6503, displayName: 'Tokyo, Japan' },
  { name: '大阪', country: '日本', countryCode: 'JP', lat: 34.6937, lng: 135.5023, displayName: '大阪, 日本' },
  { name: 'Osaka', country: 'Japan', countryCode: 'JP', lat: 34.6937, lng: 135.5023, displayName: 'Osaka, Japan' },
  { name: '京都', country: '日本', countryCode: 'JP', lat: 35.0116, lng: 135.7681, displayName: '京都, 日本' },
  { name: 'Kyoto', country: 'Japan', countryCode: 'JP', lat: 35.0116, lng: 135.7681, displayName: 'Kyoto, Japan' },
  { name: '北海道', country: '日本', countryCode: 'JP', lat: 43.0642, lng: 141.3469, displayName: '北海道, 日本' },
  { name: '奈良', country: '日本', countryCode: 'JP', lat: 34.6851, lng: 135.8048, displayName: '奈良, 日本' },
  { name: '冲绳', country: '日本', countryCode: 'JP', lat: 26.2124, lng: 127.6809, displayName: '冲绳, 日本' },
  { name: '横滨', country: '日本', countryCode: 'JP', lat: 35.4437, lng: 139.6380, displayName: '横滨, 日本' },
  { name: '名古屋', country: '日本', countryCode: 'JP', lat: 35.1815, lng: 136.9066, displayName: '名古屋, 日本' },
  { name: '福冈', country: '日本', countryCode: 'JP', lat: 33.5904, lng: 130.4017, displayName: '福冈, 日本' },
  { name: '神户', country: '日本', countryCode: 'JP', lat: 34.6901, lng: 135.1956, displayName: '神户, 日本' },

  // 韩国
  { name: '首尔', country: '韩国', countryCode: 'KR', lat: 37.5665, lng: 126.9780, displayName: '首尔, 韩国' },
  { name: 'Seoul', country: 'South Korea', countryCode: 'KR', lat: 37.5665, lng: 126.9780, displayName: 'Seoul, South Korea' },
  { name: '釜山', country: '韩国', countryCode: 'KR', lat: 35.1796, lng: 129.0756, displayName: '釜山, 韩国' },
  { name: '济州岛', country: '韩国', countryCode: 'KR', lat: 33.4996, lng: 126.5312, displayName: '济州岛, 韩国' },
  { name: '仁川', country: '韩国', countryCode: 'KR', lat: 37.4563, lng: 126.7052, displayName: '仁川, 韩国' },

  // 东南亚
  { name: '新加坡', country: '新加坡', countryCode: 'SG', lat: 1.3521, lng: 103.8198, displayName: '新加坡' },
  { name: 'Singapore', country: 'Singapore', countryCode: 'SG', lat: 1.3521, lng: 103.8198, displayName: 'Singapore' },
  { name: '曼谷', country: '泰国', countryCode: 'TH', lat: 13.7563, lng: 100.5018, displayName: '曼谷, 泰国' },
  { name: 'Bangkok', country: 'Thailand', countryCode: 'TH', lat: 13.7563, lng: 100.5018, displayName: 'Bangkok, Thailand' },
  { name: '普吉岛', country: '泰国', countryCode: 'TH', lat: 7.8804, lng: 98.3923, displayName: '普吉岛, 泰国' },
  { name: '清迈', country: '泰国', countryCode: 'TH', lat: 18.7883, lng: 98.9853, displayName: '清迈, 泰国' },
  { name: '芭提雅', country: '泰国', countryCode: 'TH', lat: 12.9236, lng: 100.8825, displayName: '芭提雅, 泰国' },
  { name: '吉隆坡', country: '马来西亚', countryCode: 'MY', lat: 3.1390, lng: 101.6869, displayName: '吉隆坡, 马来西亚' },
  { name: 'Kuala Lumpur', country: 'Malaysia', countryCode: 'MY', lat: 3.1390, lng: 101.6869, displayName: 'Kuala Lumpur, Malaysia' },
  { name: '马六甲', country: '马来西亚', countryCode: 'MY', lat: 2.1896, lng: 102.2501, displayName: '马六甲, 马来西亚' },
  { name: '槟城', country: '马来西亚', countryCode: 'MY', lat: 5.4164, lng: 100.3327, displayName: '槟城, 马来西亚' },
  { name: '巴厘岛', country: '印度尼西亚', countryCode: 'ID', lat: -8.3405, lng: 115.0920, displayName: '巴厘岛, 印度尼西亚' },
  { name: 'Bali', country: 'Indonesia', countryCode: 'ID', lat: -8.3405, lng: 115.0920, displayName: 'Bali, Indonesia' },
  { name: '雅加达', country: '印度尼西亚', countryCode: 'ID', lat: -6.2088, lng: 106.8456, displayName: '雅加达, 印度尼西亚' },
  { name: '河内', country: '越南', countryCode: 'VN', lat: 21.0285, lng: 105.8542, displayName: '河内, 越南' },
  { name: 'Hanoi', country: 'Vietnam', countryCode: 'VN', lat: 21.0285, lng: 105.8542, displayName: 'Hanoi, Vietnam' },
  { name: '胡志明市', country: '越南', countryCode: 'VN', lat: 10.8231, lng: 106.6297, displayName: '胡志明市, 越南' },
  { name: '岘港', country: '越南', countryCode: 'VN', lat: 16.0544, lng: 108.2022, displayName: '岘港, 越南' },
  { name: '芽庄', country: '越南', countryCode: 'VN', lat: 12.2388, lng: 109.1967, displayName: '芽庄, 越南' },
  { name: '马尼拉', country: '菲律宾', countryCode: 'PH', lat: 14.5995, lng: 120.9842, displayName: '马尼拉, 菲律宾' },
  { name: '长滩岛', country: '菲律宾', countryCode: 'PH', lat: 11.9674, lng: 121.9248, displayName: '长滩岛, 菲律宾' },
  { name: '金边', country: '柬埔寨', countryCode: 'KH', lat: 11.5564, lng: 104.9282, displayName: '金边, 柬埔寨' },
  { name: '暹粒', country: '柬埔寨', countryCode: 'KH', lat: 13.3671, lng: 103.8448, displayName: '暹粒, 柬埔寨' },

  // 南亚
  { name: '新德里', country: '印度', countryCode: 'IN', lat: 28.6139, lng: 77.2090, displayName: '新德里, 印度' },
  { name: 'New Delhi', country: 'India', countryCode: 'IN', lat: 28.6139, lng: 77.2090, displayName: 'New Delhi, India' },
  { name: '孟买', country: '印度', countryCode: 'IN', lat: 19.0760, lng: 72.8777, displayName: '孟买, 印度' },
  { name: '泰姬陵', country: '印度', countryCode: 'IN', lat: 27.1751, lng: 78.0421, displayName: '阿格拉(泰姬陵), 印度' },
  { name: '斯里兰卡', country: '斯里兰卡', countryCode: 'LK', lat: 6.9271, lng: 79.8612, displayName: '科伦坡, 斯里兰卡' },
  { name: '马尔代夫', country: '马尔代夫', countryCode: 'MV', lat: 3.2028, lng: 73.2207, displayName: '马累, 马尔代夫' },
  { name: 'Maldives', country: 'Maldives', countryCode: 'MV', lat: 3.2028, lng: 73.2207, displayName: 'Male, Maldives' },
  { name: '加德满都', country: '尼泊尔', countryCode: 'NP', lat: 27.7172, lng: 85.3240, displayName: '加德满都, 尼泊尔' },

  // 中东
  { name: '迪拜', country: '阿联酋', countryCode: 'AE', lat: 25.2048, lng: 55.2708, displayName: '迪拜, 阿联酋' },
  { name: 'Dubai', country: 'UAE', countryCode: 'AE', lat: 25.2048, lng: 55.2708, displayName: 'Dubai, UAE' },
  { name: '阿布扎比', country: '阿联酋', countryCode: 'AE', lat: 24.4539, lng: 54.3773, displayName: '阿布扎比, 阿联酋' },
  { name: '耶路撒冷', country: '以色列', countryCode: 'IL', lat: 31.7683, lng: 35.2137, displayName: '耶路撒冷, 以色列' },
  { name: '特拉维夫', country: '以色列', countryCode: 'IL', lat: 32.0853, lng: 34.7818, displayName: '特拉维夫, 以色列' },
  { name: '伊斯坦布尔', country: '土耳其', countryCode: 'TR', lat: 41.0082, lng: 28.9784, displayName: '伊斯坦布尔, 土耳其' },
  { name: 'Istanbul', country: 'Turkey', countryCode: 'TR', lat: 41.0082, lng: 28.9784, displayName: 'Istanbul, Turkey' },
  { name: '卡帕多奇亚', country: '土耳其', countryCode: 'TR', lat: 38.6431, lng: 34.8307, displayName: '卡帕多奇亚, 土耳其' },

  // 欧洲
  { name: '伦敦', country: '英国', countryCode: 'GB', lat: 51.5074, lng: -0.1278, displayName: '伦敦, 英国' },
  { name: 'London', country: 'United Kingdom', countryCode: 'GB', lat: 51.5074, lng: -0.1278, displayName: 'London, United Kingdom' },
  { name: '曼彻斯特', country: '英国', countryCode: 'GB', lat: 53.4808, lng: -2.2426, displayName: '曼彻斯特, 英国' },
  { name: '爱丁堡', country: '英国', countryCode: 'GB', lat: 55.9533, lng: -3.1883, displayName: '爱丁堡, 英国' },
  { name: '巴黎', country: '法国', countryCode: 'FR', lat: 48.8566, lng: 2.3522, displayName: '巴黎, 法国' },
  { name: 'Paris', country: 'France', countryCode: 'FR', lat: 48.8566, lng: 2.3522, displayName: 'Paris, France' },
  { name: '尼斯', country: '法国', countryCode: 'FR', lat: 43.7102, lng: 7.2620, displayName: '尼斯, 法国' },
  { name: '普罗旺斯', country: '法国', countryCode: 'FR', lat: 43.5283, lng: 5.4497, displayName: '普罗旺斯, 法国' },
  { name: '里昂', country: '法国', countryCode: 'FR', lat: 45.7640, lng: 4.8357, displayName: '里昂, 法国' },
  { name: '罗马', country: '意大利', countryCode: 'IT', lat: 41.9028, lng: 12.4964, displayName: '罗马, 意大利' },
  { name: 'Rome', country: 'Italy', countryCode: 'IT', lat: 41.9028, lng: 12.4964, displayName: 'Rome, Italy' },
  { name: '米兰', country: '意大利', countryCode: 'IT', lat: 45.4642, lng: 9.1900, displayName: '米兰, 意大利' },
  { name: '威尼斯', country: '意大利', countryCode: 'IT', lat: 45.4408, lng: 12.3155, displayName: '威尼斯, 意大利' },
  { name: 'Venice', country: 'Italy', countryCode: 'IT', lat: 45.4408, lng: 12.3155, displayName: 'Venice, Italy' },
  { name: '佛罗伦萨', country: '意大利', countryCode: 'IT', lat: 43.7696, lng: 11.2558, displayName: '佛罗伦萨, 意大利' },
  { name: '那不勒斯', country: '意大利', countryCode: 'IT', lat: 40.8518, lng: 14.2681, displayName: '那不勒斯, 意大利' },
  { name: '柏林', country: '德国', countryCode: 'DE', lat: 52.5200, lng: 13.4050, displayName: '柏林, 德国' },
  { name: 'Berlin', country: 'Germany', countryCode: 'DE', lat: 52.5200, lng: 13.4050, displayName: 'Berlin, Germany' },
  { name: '慕尼黑', country: '德国', countryCode: 'DE', lat: 48.1351, lng: 11.5820, displayName: '慕尼黑, 德国' },
  { name: '法兰克福', country: '德国', countryCode: 'DE', lat: 50.1109, lng: 8.6821, displayName: '法兰克福, 德国' },
  { name: '汉堡', country: '德国', countryCode: 'DE', lat: 53.5511, lng: 9.9937, displayName: '汉堡, 德国' },
  { name: '巴塞罗那', country: '西班牙', countryCode: 'ES', lat: 41.3851, lng: 2.1734, displayName: '巴塞罗那, 西班牙' },
  { name: 'Barcelona', country: 'Spain', countryCode: 'ES', lat: 41.3851, lng: 2.1734, displayName: 'Barcelona, Spain' },
  { name: '马德里', country: '西班牙', countryCode: 'ES', lat: 40.4168, lng: -3.7038, displayName: '马德里, 西班牙' },
  { name: '塞维利亚', country: '西班牙', countryCode: 'ES', lat: 37.3891, lng: -5.9845, displayName: '塞维利亚, 西班牙' },
  { name: '阿姆斯特丹', country: '荷兰', countryCode: 'NL', lat: 52.3676, lng: 4.9041, displayName: '阿姆斯特丹, 荷兰' },
  { name: 'Amsterdam', country: 'Netherlands', countryCode: 'NL', lat: 52.3676, lng: 4.9041, displayName: 'Amsterdam, Netherlands' },
  { name: '布鲁塞尔', country: '比利时', countryCode: 'BE', lat: 50.8503, lng: 4.3517, displayName: '布鲁塞尔, 比利时' },
  { name: '维也纳', country: '奥地利', countryCode: 'AT', lat: 48.2082, lng: 16.3738, displayName: '维也纳, 奥地利' },
  { name: 'Vienna', country: 'Austria', countryCode: 'AT', lat: 48.2082, lng: 16.3738, displayName: 'Vienna, Austria' },
  { name: '萨尔茨堡', country: '奥地利', countryCode: 'AT', lat: 47.8095, lng: 13.0550, displayName: '萨尔茨堡, 奥地利' },
  { name: '布拉格', country: '捷克', countryCode: 'CZ', lat: 50.0755, lng: 14.4378, displayName: '布拉格, 捷克' },
  { name: 'Prague', country: 'Czech Republic', countryCode: 'CZ', lat: 50.0755, lng: 14.4378, displayName: 'Prague, Czech Republic' },
  { name: '布达佩斯', country: '匈牙利', countryCode: 'HU', lat: 47.4979, lng: 19.0402, displayName: '布达佩斯, 匈牙利' },
  { name: '华沙', country: '波兰', countryCode: 'PL', lat: 52.2297, lng: 21.0122, displayName: '华沙, 波兰' },
  { name: '克拉科夫', country: '波兰', countryCode: 'PL', lat: 50.0647, lng: 19.9450, displayName: '克拉科夫, 波兰' },
  { name: '哥本哈根', country: '丹麦', countryCode: 'DK', lat: 55.6761, lng: 12.5683, displayName: '哥本哈根, 丹麦' },
  { name: '斯德哥尔摩', country: '瑞典', countryCode: 'SE', lat: 59.3293, lng: 18.0686, displayName: '斯德哥尔摩, 瑞典' },
  { name: '奥斯陆', country: '挪威', countryCode: 'NO', lat: 59.9139, lng: 10.7522, displayName: '奥斯陆, 挪威' },
  { name: '赫尔辛基', country: '芬兰', countryCode: 'FI', lat: 60.1699, lng: 24.9384, displayName: '赫尔辛基, 芬兰' },
  { name: '雷克雅未克', country: '冰岛', countryCode: 'IS', lat: 64.1466, lng: -21.9426, displayName: '雷克雅未克, 冰岛' },
  { name: 'Reykjavik', country: 'Iceland', countryCode: 'IS', lat: 64.1466, lng: -21.9426, displayName: 'Reykjavik, Iceland' },
  { name: '苏黎世', country: '瑞士', countryCode: 'CH', lat: 47.3769, lng: 8.5417, displayName: '苏黎世, 瑞士' },
  { name: '日内瓦', country: '瑞士', countryCode: 'CH', lat: 46.2044, lng: 6.1432, displayName: '日内瓦, 瑞士' },
  { name: '因特拉肯', country: '瑞士', countryCode: 'CH', lat: 46.6863, lng: 7.8632, displayName: '因特拉肯, 瑞士' },
  { name: '里斯本', country: '葡萄牙', countryCode: 'PT', lat: 38.7223, lng: -9.1393, displayName: '里斯本, 葡萄牙' },
  { name: 'Lisbon', country: 'Portugal', countryCode: 'PT', lat: 38.7223, lng: -9.1393, displayName: 'Lisbon, Portugal' },
  { name: '波尔图', country: '葡萄牙', countryCode: 'PT', lat: 41.1579, lng: -8.6291, displayName: '波尔图, 葡萄牙' },
  { name: '雅典', country: '希腊', countryCode: 'GR', lat: 37.9838, lng: 23.7275, displayName: '雅典, 希腊' },
  { name: 'Athens', country: 'Greece', countryCode: 'GR', lat: 37.9838, lng: 23.7275, displayName: 'Athens, Greece' },
  { name: '圣托里尼', country: '希腊', countryCode: 'GR', lat: 36.3932, lng: 25.4615, displayName: '圣托里尼, 希腊' },
  { name: 'Santorini', country: 'Greece', countryCode: 'GR', lat: 36.3932, lng: 25.4615, displayName: 'Santorini, Greece' },
  { name: '杜布罗夫尼克', country: '克罗地亚', countryCode: 'HR', lat: 42.6507, lng: 18.0944, displayName: '杜布罗夫尼克, 克罗地亚' },
  { name: '莫斯科', country: '俄罗斯', countryCode: 'RU', lat: 55.7558, lng: 37.6173, displayName: '莫斯科, 俄罗斯' },
  { name: 'Moscow', country: 'Russia', countryCode: 'RU', lat: 55.7558, lng: 37.6173, displayName: 'Moscow, Russia' },
  { name: '圣彼得堡', country: '俄罗斯', countryCode: 'RU', lat: 59.9311, lng: 30.3609, displayName: '圣彼得堡, 俄罗斯' },

  // 北美
  { name: '纽约', country: '美国', countryCode: 'US', lat: 40.7128, lng: -74.0060, displayName: '纽约, 美国' },
  { name: 'New York', country: 'USA', countryCode: 'US', lat: 40.7128, lng: -74.0060, displayName: 'New York, USA' },
  { name: '洛杉矶', country: '美国', countryCode: 'US', lat: 34.0522, lng: -118.2437, displayName: '洛杉矶, 美国' },
  { name: 'Los Angeles', country: 'USA', countryCode: 'US', lat: 34.0522, lng: -118.2437, displayName: 'Los Angeles, USA' },
  { name: '旧金山', country: '美国', countryCode: 'US', lat: 37.7749, lng: -122.4194, displayName: '旧金山, 美国' },
  { name: 'San Francisco', country: 'USA', countryCode: 'US', lat: 37.7749, lng: -122.4194, displayName: 'San Francisco, USA' },
  { name: '拉斯维加斯', country: '美国', countryCode: 'US', lat: 36.1699, lng: -115.1398, displayName: '拉斯维加斯, 美国' },
  { name: 'Las Vegas', country: 'USA', countryCode: 'US', lat: 36.1699, lng: -115.1398, displayName: 'Las Vegas, USA' },
  { name: '西雅图', country: '美国', countryCode: 'US', lat: 47.6062, lng: -122.3321, displayName: '西雅图, 美国' },
  { name: 'Seattle', country: 'USA', countryCode: 'US', lat: 47.6062, lng: -122.3321, displayName: 'Seattle, USA' },
  { name: '芝加哥', country: '美国', countryCode: 'US', lat: 41.8781, lng: -87.6298, displayName: '芝加哥, 美国' },
  { name: 'Chicago', country: 'USA', countryCode: 'US', lat: 41.8781, lng: -87.6298, displayName: 'Chicago, USA' },
  { name: '迈阿密', country: '美国', countryCode: 'US', lat: 25.7617, lng: -80.1918, displayName: '迈阿密, 美国' },
  { name: 'Miami', country: 'USA', countryCode: 'US', lat: 25.7617, lng: -80.1918, displayName: 'Miami, USA' },
  { name: '华盛顿', country: '美国', countryCode: 'US', lat: 38.9072, lng: -77.0369, displayName: '华盛顿, 美国' },
  { name: 'Washington DC', country: 'USA', countryCode: 'US', lat: 38.9072, lng: -77.0369, displayName: 'Washington DC, USA' },
  { name: '波士顿', country: '美国', countryCode: 'US', lat: 42.3601, lng: -71.0589, displayName: '波士顿, 美国' },
  { name: 'Boston', country: 'USA', countryCode: 'US', lat: 42.3601, lng: -71.0589, displayName: 'Boston, USA' },
  { name: '夏威夷', country: '美国', countryCode: 'US', lat: 21.3069, lng: -157.8583, displayName: '夏威夷, 美国' },
  { name: 'Hawaii', country: 'USA', countryCode: 'US', lat: 21.3069, lng: -157.8583, displayName: 'Honolulu, Hawaii, USA' },
  { name: '多伦多', country: '加拿大', countryCode: 'CA', lat: 43.6532, lng: -79.3832, displayName: '多伦多, 加拿大' },
  { name: 'Toronto', country: 'Canada', countryCode: 'CA', lat: 43.6532, lng: -79.3832, displayName: 'Toronto, Canada' },
  { name: '温哥华', country: '加拿大', countryCode: 'CA', lat: 49.2827, lng: -123.1207, displayName: '温哥华, 加拿大' },
  { name: 'Vancouver', country: 'Canada', countryCode: 'CA', lat: 49.2827, lng: -123.1207, displayName: 'Vancouver, Canada' },
  { name: '蒙特利尔', country: '加拿大', countryCode: 'CA', lat: 45.5017, lng: -73.5673, displayName: '蒙特利尔, 加拿大' },
  { name: '墨西哥城', country: '墨西哥', countryCode: 'MX', lat: 19.4326, lng: -99.1332, displayName: '墨西哥城, 墨西哥' },
  { name: '坎昆', country: '墨西哥', countryCode: 'MX', lat: 21.1619, lng: -86.8515, displayName: '坎昆, 墨西哥' },
  { name: 'Cancun', country: 'Mexico', countryCode: 'MX', lat: 21.1619, lng: -86.8515, displayName: 'Cancun, Mexico' },

  // 南美
  { name: '里约热内卢', country: '巴西', countryCode: 'BR', lat: -22.9068, lng: -43.1729, displayName: '里约热内卢, 巴西' },
  { name: 'Rio de Janeiro', country: 'Brazil', countryCode: 'BR', lat: -22.9068, lng: -43.1729, displayName: 'Rio de Janeiro, Brazil' },
  { name: '圣保罗', country: '巴西', countryCode: 'BR', lat: -23.5505, lng: -46.6333, displayName: '圣保罗, 巴西' },
  { name: '布宜诺斯艾利斯', country: '阿根廷', countryCode: 'AR', lat: -34.6037, lng: -58.3816, displayName: '布宜诺斯艾利斯, 阿根廷' },
  { name: 'Buenos Aires', country: 'Argentina', countryCode: 'AR', lat: -34.6037, lng: -58.3816, displayName: 'Buenos Aires, Argentina' },
  { name: '利马', country: '秘鲁', countryCode: 'PE', lat: -12.0464, lng: -77.0428, displayName: '利马, 秘鲁' },
  { name: '马丘比丘', country: '秘鲁', countryCode: 'PE', lat: -13.1631, lng: -72.5450, displayName: '马丘比丘, 秘鲁' },
  { name: 'Machu Picchu', country: 'Peru', countryCode: 'PE', lat: -13.1631, lng: -72.5450, displayName: 'Machu Picchu, Peru' },
  { name: '圣地亚哥', country: '智利', countryCode: 'CL', lat: -33.4489, lng: -70.6693, displayName: '圣地亚哥, 智利' },

  // 大洋洲
  { name: '悉尼', country: '澳大利亚', countryCode: 'AU', lat: -33.8688, lng: 151.2093, displayName: '悉尼, 澳大利亚' },
  { name: 'Sydney', country: 'Australia', countryCode: 'AU', lat: -33.8688, lng: 151.2093, displayName: 'Sydney, Australia' },
  { name: '墨尔本', country: '澳大利亚', countryCode: 'AU', lat: -37.8136, lng: 144.9631, displayName: '墨尔本, 澳大利亚' },
  { name: 'Melbourne', country: 'Australia', countryCode: 'AU', lat: -37.8136, lng: 144.9631, displayName: 'Melbourne, Australia' },
  { name: '布里斯班', country: '澳大利亚', countryCode: 'AU', lat: -27.4698, lng: 153.0251, displayName: '布里斯班, 澳大利亚' },
  { name: '黄金海岸', country: '澳大利亚', countryCode: 'AU', lat: -28.0167, lng: 153.4000, displayName: '黄金海岸, 澳大利亚' },
  { name: '珀斯', country: '澳大利亚', countryCode: 'AU', lat: -31.9505, lng: 115.8605, displayName: '珀斯, 澳大利亚' },
  { name: '奥克兰', country: '新西兰', countryCode: 'NZ', lat: -36.8485, lng: 174.7633, displayName: '奥克兰, 新西兰' },
  { name: 'Auckland', country: 'New Zealand', countryCode: 'NZ', lat: -36.8485, lng: 174.7633, displayName: 'Auckland, New Zealand' },
  { name: '皇后镇', country: '新西兰', countryCode: 'NZ', lat: -45.0312, lng: 168.6626, displayName: '皇后镇, 新西兰' },
  { name: 'Queenstown', country: 'New Zealand', countryCode: 'NZ', lat: -45.0312, lng: 168.6626, displayName: 'Queenstown, New Zealand' },

  // 非洲
  { name: '开罗', country: '埃及', countryCode: 'EG', lat: 30.0444, lng: 31.2357, displayName: '开罗, 埃及' },
  { name: 'Cairo', country: 'Egypt', countryCode: 'EG', lat: 30.0444, lng: 31.2357, displayName: 'Cairo, Egypt' },
  { name: '开普敦', country: '南非', countryCode: 'ZA', lat: -33.9249, lng: 18.4241, displayName: '开普敦, 南非' },
  { name: 'Cape Town', country: 'South Africa', countryCode: 'ZA', lat: -33.9249, lng: 18.4241, displayName: 'Cape Town, South Africa' },
  { name: '马拉喀什', country: '摩洛哥', countryCode: 'MA', lat: 31.6295, lng: -7.9811, displayName: '马拉喀什, 摩洛哥' },
  { name: 'Marrakech', country: 'Morocco', countryCode: 'MA', lat: 31.6295, lng: -7.9811, displayName: 'Marrakech, Morocco' },
  { name: '内罗毕', country: '肯尼亚', countryCode: 'KE', lat: -1.2921, lng: 36.8219, displayName: '内罗毕, 肯尼亚' },
  { name: '毛里求斯', country: '毛里求斯', countryCode: 'MU', lat: -20.3484, lng: 57.5522, displayName: '毛里求斯' },
  { name: 'Mauritius', country: 'Mauritius', countryCode: 'MU', lat: -20.3484, lng: 57.5522, displayName: 'Mauritius' },
];

// 搜索城市
export function searchCities(query: string, limit: number = 10): CitySearchResult[] {
  if (!query || query.length < 1) return [];

  const lowerQuery = query.toLowerCase();

  return worldCities
    .filter(city =>
      city.name.toLowerCase().includes(lowerQuery) ||
      city.country.toLowerCase().includes(lowerQuery) ||
      city.displayName.toLowerCase().includes(lowerQuery)
    )
    .slice(0, limit);
}

// 根据经纬度查找最近的城市
export function findNearestCity(lat: number, lng: number): CitySearchResult | null {
  if (worldCities.length === 0) return null;

  let nearest = worldCities[0];
  let minDistance = getDistance(lat, lng, nearest.lat, nearest.lng);

  for (const city of worldCities) {
    const distance = getDistance(lat, lng, city.lat, city.lng);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = city;
    }
  }

  // 如果距离超过 200km，返回 null
  if (minDistance > 200) return null;

  return nearest;
}

// 计算两点之间的距离（km）
function getDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // 地球半径 km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

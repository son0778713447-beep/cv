/*
  data.js - the demo's sample catalogue: 30 HCMC properties from the project's verified CSV, four room
  types each, and prices/inventory derived from a hash so every visitor sees the same figures. This is
  sample data, not customer data; the real catalogue lives in MySQL.
*/
import { fnv1a32, unit } from './hash.js';

export const ROOM_TYPES = [
  { id: 'STD', name: 'Phòng tiêu chuẩn', capacity: 2, multiplier: 1 },
  { id: 'DLX', name: 'Phòng hai giường', capacity: 2, multiplier: 1.35 },
  { id: 'FAM', name: 'Phòng gia đình', capacity: 4, multiplier: 1.8 },
  { id: 'STE', name: 'Phòng hạng sang', capacity: 3, multiplier: 2.4 },
];

export const TAX_RATE = 0.08;
export const SERVICE_FEE_RATE = 0.05;

export const PROPERTY_ROWS = [
  { id: 1, name: "Silverland Yen Hotel", address: "73-75 Thủ Khoa Huân, Thành phố Hồ Chí Minh" },
  { id: 2, name: "The Myst Dong Khoi", address: "6-8 Hồ Huấn Nghiệp, Thành phố Hồ Chí Minh" },
  { id: 3, name: "Liberty Central Saigon Riverside", address: "17 Tôn Đức Thắng, Thành phố Hồ Chí Minh" },
  { id: 4, name: "Liberty Central Saigon Centre", address: "179 Lê Thánh Tôn, Thành phố Hồ Chí Minh" },
  { id: 5, name: "Liberty Central Saigon Citypoint", address: "59 Pasteur, Thành phố Hồ Chí Minh" },
  { id: 6, name: "Central Palace Hotel", address: "39-39A Nguyễn Trung Trực, Thành phố Hồ Chí Minh" },
  { id: 7, name: "Ramana Saigon Hotel", address: "323 Lê Văn Sỹ, Thành phố Hồ Chí Minh" },
  { id: 8, name: "Vissai Saigon Hotel", address: "144 Nguyễn Văn Trỗi, Thành phố Hồ Chí Minh" },
  { id: 9, name: "First Hotel", address: "18 Hoàng Việt, Thành phố Hồ Chí Minh" },
  { id: 10, name: "Mai House Saigon Hotel", address: "157 Nam Kỳ Khởi Nghĩa, Thành phố Hồ Chí Minh" },
  { id: 11, name: "Hotel Grand Saigon", address: "8 Đồng Khởi, Thành phố Hồ Chí Minh" },
  { id: 12, name: "Rex Hotel Saigon", address: "141 Nguyễn Huệ, Thành phố Hồ Chí Minh" },
  { id: 13, name: "Renaissance Riverside Hotel Saigon", address: "8-15 Tôn Đức Thắng, Thành phố Hồ Chí Minh" },
  { id: 14, name: "Sheraton Saigon Grand Opera Hotel", address: "88 Đồng Khởi, Thành phố Hồ Chí Minh" },
  { id: 15, name: "New World Saigon Hotel", address: "76 Lê Lai, Thành phố Hồ Chí Minh" },
  { id: 16, name: "Hotel Majestic Saigon", address: "1 Đồng Khởi, Thành phố Hồ Chí Minh" },
  { id: 17, name: "Sofitel Saigon Plaza", address: "17 Lê Duẩn, Thành phố Hồ Chí Minh" },
  { id: 18, name: "Lotte Hotel Saigon", address: "2A-4A Tôn Đức Thắng, Thành phố Hồ Chí Minh" },
  { id: 19, name: "Pullman Saigon Centre", address: "148 Trần Hưng Đạo, Thành phố Hồ Chí Minh" },
  { id: 20, name: "Park Hyatt Saigon", address: "2 Công Trường Lam Sơn, Thành phố Hồ Chí Minh" },
  { id: 21, name: "Caravelle Saigon", address: "19-23 Công Trường Lam Sơn, Thành phố Hồ Chí Minh" },
  { id: 22, name: "Hotel Nikko Saigon", address: "235 Nguyễn Văn Cừ, Thành phố Hồ Chí Minh" },
  { id: 23, name: "The Reverie Saigon Hotel", address: "22-36 Nguyễn Huệ, Thành phố Hồ Chí Minh" },
  { id: 24, name: "Le Méridien Saigon", address: "3C Tôn Đức Thắng, Thành phố Hồ Chí Minh" },
  { id: 25, name: "La Vela Saigon Hotel", address: "280 Nam Kỳ Khởi Nghĩa, Thành phố Hồ Chí Minh" },
  { id: 26, name: "Hôtel des Arts Saigon - MGallery Collection", address: "76-78 Nguyễn Thị Minh Khai, Thành phố Hồ Chí Minh" },
  { id: 27, name: "Windsor Plaza Hotel", address: "18 An Dương Vương, Thành phố Hồ Chí Minh" },
  { id: 28, name: "Silverland Min Hotel", address: "81 Hai Bà Trưng, Thành phố Hồ Chí Minh" },
  { id: 29, name: "Vien Dong Hotel", address: "275A Phạm Ngũ Lão, Thành phố Hồ Chí Minh" },
  { id: 30, name: "Hotel Continental Saigon", address: "132-134 Đồng Khởi, Thành phố Hồ Chí Minh" },
];

const STATUS = (id) => (id <= 27 ? 'ACTIVE' : id === 28 ? 'DRAFT' : id === 29 ? 'PENDING_REVIEW' : 'SUSPENDED');

const slugify = (text) => text
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .replace(/Đ/g, 'D')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export function buildDataset() {
  return PROPERTY_ROWS.map(({ id, name, address }) => ({
    id,
    slug: slugify(name) + '-' + id,
    name,
    address,
    status: STATUS(id),
    rating: 4 + Math.round(unit('rating:' + id) * 10) / 10,
    basePrice: 1_200_000 + Math.round(unit('price:' + id) * 33) * 100_000,
    roomTypes: ROOM_TYPES.map((room) => ({ ...room })),
  }));
}

export function inventoryFor(propertyId, roomTypeId, isoDate) {
  return fnv1a32('inv:' + propertyId + ':' + roomTypeId + ':' + isoDate) % 7;
}

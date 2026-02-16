// =============================================================================
// 래미안대치팰리스 - 샘플 데이터 (MVP)
// =============================================================================

export interface SamplePriceStat {
  month: string;
  avg: number; // 만원
  min: number;
  max: number;
  count: number;
}

export interface SampleTransaction {
  id: string;
  date: string;
  floor: number;
  areaSqm: number;
  price: number; // 만원
  isHighest: boolean;
}

export interface SampleSubwayStation {
  name: string;
  line: string;
  distanceM: number;
}

export interface SampleSchool {
  name: string;
  type: "elementary" | "middle" | "high";
  distanceM: number;
}

export interface SampleComplexData {
  name: string;
  slug: string;
  address: string;
  addressRoad: string;
  sigungu: string;
  dong: string;
  buildYear: number;
  totalHouseholds: number;
  buildingCount: number;
  floorMax: number;
  parkingTotal: number;
  areaMin: number;
  areaMax: number;
  currentPrice: number; // 만원 (대표 시세)
  highestPrice: number;
  lowestPrice: number;
  annualTxCount: number;
  momentum3m: number;
  schoolScore: number;
  stationPremium: number;
  monthlyStats: SamplePriceStat[];
  recentTransactions: SampleTransaction[];
  subwayStations: SampleSubwayStation[];
  schools: SampleSchool[];
}

export const sampleComplex: SampleComplexData = {
  name: "래미안대치팰리스",
  slug: "raemian-daechi-palace",
  address: "서울특별시 강남구 대치동 994",
  addressRoad: "서울특별시 강남구 삼성로 212",
  sigungu: "강남구",
  dong: "대치동",
  buildYear: 2015,
  totalHouseholds: 1608,
  buildingCount: 15,
  floorMax: 35,
  parkingTotal: 2150,
  areaMin: 59.96,
  areaMax: 114.8,
  currentPrice: 382000,
  highestPrice: 472000,
  lowestPrice: 285000,
  annualTxCount: 127,
  momentum3m: 2.3,
  schoolScore: 92,
  stationPremium: 15,

  monthlyStats: [
    { month: "2025-03", avg: 348000, min: 285000, max: 420000, count: 8 },
    { month: "2025-04", avg: 352000, min: 290000, max: 425000, count: 11 },
    { month: "2025-05", avg: 355000, min: 288000, max: 430000, count: 14 },
    { month: "2025-06", avg: 358000, min: 292000, max: 435000, count: 12 },
    { month: "2025-07", avg: 360000, min: 295000, max: 438000, count: 9 },
    { month: "2025-08", avg: 362000, min: 298000, max: 440000, count: 10 },
    { month: "2025-09", avg: 365000, min: 300000, max: 445000, count: 13 },
    { month: "2025-10", avg: 368000, min: 302000, max: 448000, count: 11 },
    { month: "2025-11", avg: 372000, min: 305000, max: 452000, count: 10 },
    { month: "2025-12", avg: 375000, min: 308000, max: 458000, count: 12 },
    { month: "2026-01", avg: 378000, min: 310000, max: 465000, count: 9 },
    { month: "2026-02", avg: 382000, min: 315000, max: 472000, count: 8 },
  ],

  recentTransactions: [
    { id: "tx-01", date: "2026-02-08", floor: 28, areaSqm: 114.8, price: 472000, isHighest: true },
    { id: "tx-02", date: "2026-02-03", floor: 15, areaSqm: 84.97, price: 385000, isHighest: false },
    { id: "tx-03", date: "2026-01-28", floor: 22, areaSqm: 84.97, price: 392000, isHighest: false },
    { id: "tx-04", date: "2026-01-15", floor: 8, areaSqm: 59.96, price: 315000, isHighest: false },
    { id: "tx-05", date: "2026-01-10", floor: 31, areaSqm: 114.8, price: 465000, isHighest: false },
    { id: "tx-06", date: "2025-12-22", floor: 18, areaSqm: 84.97, price: 378000, isHighest: false },
    { id: "tx-07", date: "2025-12-15", floor: 5, areaSqm: 59.96, price: 308000, isHighest: false },
    { id: "tx-08", date: "2025-12-08", floor: 25, areaSqm: 114.8, price: 458000, isHighest: true },
    { id: "tx-09", date: "2025-12-01", floor: 12, areaSqm: 84.97, price: 370000, isHighest: false },
    { id: "tx-10", date: "2025-11-20", floor: 20, areaSqm: 84.97, price: 375000, isHighest: false },
  ],

  subwayStations: [
    { name: "도곡역", line: "3호선", distanceM: 350 },
    { name: "한티역", line: "분당선", distanceM: 600 },
  ],

  schools: [
    { name: "대치초등학교", type: "elementary", distanceM: 200 },
    { name: "대청중학교", type: "middle", distanceM: 400 },
    { name: "휘문고등학교", type: "high", distanceM: 800 },
  ],
};

// =============================================================================
// 집값 MVP - Core TypeScript Types
// =============================================================================

/** 아파트 단지 기본 정보 (K-APT 기반) */
export interface Complex {
  id: string;
  kaptCode: string;
  name: string;
  slug: string;
  sido: string;
  sigungu: string;
  bjdCode: string;
  bjdName: string;
  addressJibun: string;
  addressRoad: string;
  buildYear: number;
  totalHouseholds: number;
  buildingCount: number;
  floorMax: number;
  parkingTotal: number;
  heatingType: string;
  constructor: string;
  lat: number;
  lng: number;
  isPublished: boolean;
}

/** 실거래가 거래 내역 */
export interface Transaction {
  id: string;
  complexId: string;
  dealDate: string; // YYYY-MM-DD
  priceKrw: number; // 만원 단위
  areaSqm: number;
  floor: number;
  buildYear: number;
}

/** 월별 가격 통계 */
export interface MonthlyPriceStat {
  month: string; // YYYY-MM
  areaBand: 'lt60' | '60to85' | 'ge85';
  txCount: number;
  medianPrice: number; // 만원
  p25Price: number;
  p75Price: number;
}

/** 파생 지표 */
export interface ComplexMetrics {
  complexId: string;
  schoolScore: number | null; // 0-100
  priceMomentum3m: number | null; // 퍼센트
  priceMomentum12m: number | null;
  txCount3m: number;
  txCount12m: number;
  volatility12m: number | null;
  nearestStation: {
    name: string;
    line: string;
    distanceM: number;
  } | null;
  nearestSchools: Array<{
    name: string;
    type: 'elementary' | 'middle' | 'high';
    distanceM: number;
  }>;
  stationPremium: number | null; // 퍼센트
}

/** SEO 콘텐츠 블록 */
export interface ComplexContent {
  complexId: string;
  wordCount: number;
  overviewMd: string;
  priceInsightsMd: string;
  transitInsightsMd: string;
  schoolInsightsMd: string;
  riskInsightsMd: string;
}

/** 지하철역 */
export interface SubwayStation {
  id: string;
  stationCode: string;
  name: string;
  line: string;
  lat: number;
  lng: number;
}

/** 학교 */
export interface School {
  id: string;
  schoolCode: string;
  name: string;
  schoolType: 'elementary' | 'middle' | 'high';
  lat: number;
  lng: number;
}

/** 중개사 */
export interface Agent {
  id: string;
  name: string;
  officeName: string;
  licenseNumber: string;
  phone: string;
  email: string;
  profileSlug: string;
  bio: string;
  serviceArea: {
    sigungu: string;
    dongs: string[];
  };
  specialties: string[];
  status: 'active' | 'paused' | 'disabled';
}

/** 리드 (상담 요청) */
export interface Lead {
  id: string;
  createdAt: string;
  requesterName: string;
  phone: string;
  preferredContactMethod: 'phone' | 'kakao' | 'email';
  intent: 'complex_inquiry' | 'compare_request' | 'buying_consult';
  status: 'new' | 'matched' | 'in_progress' | 'closed' | 'spam';
  complexId: string | null;
  budgetMinKrw: number | null;
  budgetMaxKrw: number | null;
  timeframe: string | null;
  message: string | null;
  leadToken: string;
}

/** 리드 배정 */
export interface LeadAssignment {
  id: string;
  leadId: string;
  agentId: string;
  matchScore: number;
  matchReason: Record<string, unknown>;
  status: 'offered' | 'accepted' | 'declined' | 'expired' | 'revoked';
  assignedAt: string;
  expiresAt: string;
  respondedAt: string | null;
}

// =============================================================================
// 유틸리티 타입
// =============================================================================

/** 단지 상세 페이지에서 사용하는 통합 데이터 */
export interface ComplexDetailData {
  complex: Complex;
  metrics: ComplexMetrics;
  content: ComplexContent;
  recentTransactions: Transaction[];
  monthlyStats: MonthlyPriceStat[];
  similarComplexes: Array<Complex & { similarity: number }>;
  matchedAgents: Agent[];
}

/** 단지 비교 데이터 */
export interface CompareData {
  complexA: Complex;
  complexB: Complex;
  metricsA: ComplexMetrics;
  metricsB: ComplexMetrics;
  monthlyStatsA: MonthlyPriceStat[];
  monthlyStatsB: MonthlyPriceStat[];
}

/** 가격 포맷 옵션 */
export type PriceUnit = 'man' | 'eok'; // 만원 | 억원

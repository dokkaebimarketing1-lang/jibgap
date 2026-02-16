// =============================================================================
// 데이터 레이어: Mock ↔ Real API 전환 가능 구조
// =============================================================================
// 환경변수 USE_REAL_API=true 설정 시 실제 API 호출, 기본값은 mock 데이터 사용
//
// 사용법:
//   import { api } from '@/lib/api';
//   const complexes = await api.getComplexes();
//   const detail = await api.getComplexDetail('래미안-대치팰리스');
// =============================================================================

import type {
  Complex,
  Transaction,
  MonthlyPriceStat,
  ComplexMetrics,
  ComplexContent,
  ComplexDetailData,
  CompareData,
  Agent,
  SubwayStation,
  School,
} from '@/types';

// Mock 데이터 import (API 키 없을 때 사용)
// 실제 API 연동 시 이 import는 tree-shaking으로 제거됨
let mockModule: typeof import('@/data/mock-data') | null = null;

async function getMockData() {
  if (!mockModule) {
    mockModule = await import('@/data/mock-data');
  }
  return mockModule;
}

const USE_REAL_API = process.env.USE_REAL_API === 'true';

// =============================================================================
// API Interface
// =============================================================================

export interface DataAPI {
  // 단지 목록
  getComplexes(): Promise<Complex[]>;
  getComplexBySlug(slug: string): Promise<Complex | null>;
  getComplexById(id: string): Promise<Complex | null>;

  // 거래 내역
  getTransactions(complexId: string): Promise<Transaction[]>;
  getMonthlyStats(complexId: string): Promise<MonthlyPriceStat[]>;

  // 파생 지표
  getMetrics(complexId: string): Promise<ComplexMetrics | null>;

  // SEO 콘텐츠
  getContent(complexId: string): Promise<ComplexContent | null>;

  // 단지 상세 (통합)
  getComplexDetail(slug: string): Promise<ComplexDetailData | null>;

  // 단지 비교
  getCompareData(slugA: string, slugB: string): Promise<CompareData | null>;

  // 중개사
  getAgents(): Promise<Agent[]>;
  getAgentsByArea(dong: string): Promise<Agent[]>;

  // POI
  getSubwayStations(): Promise<SubwayStation[]>;
  getSchools(): Promise<School[]>;
}

// =============================================================================
// Mock API 구현
// =============================================================================

const mockAPI: DataAPI = {
  async getComplexes() {
    const data = await getMockData();
    return data.complexes;
  },

  async getComplexBySlug(slug: string) {
    const data = await getMockData();
    return data.getComplexBySlug(slug) ?? null;
  },

  async getComplexById(id: string) {
    const data = await getMockData();
    return data.getComplexById(id) ?? null;
  },

  async getTransactions(complexId: string) {
    const data = await getMockData();
    return data.getTransactionsByComplexId(complexId);
  },

  async getMonthlyStats(complexId: string) {
    const data = await getMockData();
    return data.getMonthlyPriceStats(complexId);
  },

  async getMetrics(complexId: string) {
    const data = await getMockData();
    return data.complexMetrics.find(m => m.complexId === complexId) ?? null;
  },

  async getContent(complexId: string) {
    const data = await getMockData();
    return data.complexContents.find(c => c.complexId === complexId) ?? null;
  },

  async getComplexDetail(slug: string) {
    const data = await getMockData();
    const complex = data.getComplexBySlug(slug);
    if (!complex) return null;

    const metrics = data.complexMetrics.find(m => m.complexId === complex.id);
    const content = data.complexContents.find(c => c.complexId === complex.id);
    const transactions = data.getTransactionsByComplexId(complex.id);
    const monthlyStats = data.getMonthlyPriceStats(complex.id);

    // 유사 단지: 같은 법정동 또는 비슷한 가격대
    const recentPrice = transactions[0]?.priceKrw ?? 0;
    const similarComplexes = data.complexes
      .filter(c => c.id !== complex.id)
      .map(c => {
        const cTx = data.getTransactionsByComplexId(c.id);
        const cPrice = cTx[0]?.priceKrw ?? 0;
        const priceDiff = Math.abs(cPrice - recentPrice) / (recentPrice || 1);
        const sameDong = c.bjdName === complex.bjdName ? 0.3 : 0;
        const similarity = Math.max(0, 100 - priceDiff * 100) * 0.7 + sameDong * 100;
        return { ...c, similarity: Math.round(similarity * 10) / 10 };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5);

    // 매칭 중개사: 해당 동 서비스하는 active 중개사
    const matchedAgents = data.agents.filter(
      a => a.status === 'active' && a.serviceArea.dongs.includes(complex.bjdName)
    ).slice(0, 3);

    return {
      complex,
      metrics: metrics ?? {
        complexId: complex.id,
        schoolScore: null,
        priceMomentum3m: null,
        priceMomentum12m: null,
        txCount3m: 0,
        txCount12m: 0,
        volatility12m: null,
        nearestStation: null,
        nearestSchools: [],
        stationPremium: null,
      },
      content: content ?? {
        complexId: complex.id,
        wordCount: 0,
        overviewMd: '',
        priceInsightsMd: '',
        transitInsightsMd: '',
        schoolInsightsMd: '',
        riskInsightsMd: '',
      },
      recentTransactions: transactions.slice(0, 20),
      monthlyStats,
      similarComplexes,
      matchedAgents,
    };
  },

  async getCompareData(slugA: string, slugB: string) {
    const data = await getMockData();
    const complexA = data.getComplexBySlug(slugA);
    const complexB = data.getComplexBySlug(slugB);
    if (!complexA || !complexB) return null;

    const metricsA = data.complexMetrics.find(m => m.complexId === complexA.id);
    const metricsB = data.complexMetrics.find(m => m.complexId === complexB.id);

    const defaultMetrics = (id: string): ComplexMetrics => ({
      complexId: id,
      schoolScore: null,
      priceMomentum3m: null,
      priceMomentum12m: null,
      txCount3m: 0,
      txCount12m: 0,
      volatility12m: null,
      nearestStation: null,
      nearestSchools: [],
      stationPremium: null,
    });

    return {
      complexA,
      complexB,
      metricsA: metricsA ?? defaultMetrics(complexA.id),
      metricsB: metricsB ?? defaultMetrics(complexB.id),
      monthlyStatsA: data.getMonthlyPriceStats(complexA.id),
      monthlyStatsB: data.getMonthlyPriceStats(complexB.id),
    };
  },

  async getAgents() {
    const data = await getMockData();
    return data.agents.filter(a => a.status === 'active');
  },

  async getAgentsByArea(dong: string) {
    const data = await getMockData();
    return data.agents.filter(
      a => a.status === 'active' && a.serviceArea.dongs.includes(dong)
    );
  },

  async getSubwayStations() {
    const data = await getMockData();
    return data.subwayStations;
  },

  async getSchools() {
    const data = await getMockData();
    return data.schools;
  },
};

// =============================================================================
// Real API 구현 (API 키 발급 후 활성화)
// =============================================================================

// const realAPI: DataAPI = {
//   async getComplexes() {
//     // TODO: Supabase에서 조회
//     const { data } = await supabase
//       .from('complexes')
//       .select('*')
//       .eq('is_published', true)
//       .order('name_ko');
//     return data ?? [];
//   },
//   // ... 나머지 메서드 구현
// };

// =============================================================================
// Export: 환경에 따라 자동 전환
// =============================================================================

export const api: DataAPI = USE_REAL_API
  ? mockAPI // TODO: realAPI로 교체
  : mockAPI;

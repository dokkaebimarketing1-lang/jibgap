// =============================================================================
// Mock Data Stub
// =============================================================================
// 최소한의 빈 데이터 스텁. 실제 mock 데이터가 완성되면 이 파일을 교체합니다.

import type {
  Complex,
  Transaction,
  MonthlyPriceStat,
  ComplexMetrics,
  ComplexContent,
  Agent,
  SubwayStation,
  School,
} from '@/types';

// ── 기본 데이터 ──

export const complexes: Complex[] = [];
export const transactions: Transaction[] = [];
export const monthlyPriceStats: MonthlyPriceStat[] = [];
export const complexMetrics: ComplexMetrics[] = [];
export const complexContents: ComplexContent[] = [];
export const agents: Agent[] = [];
export const subwayStations: SubwayStation[] = [];
export const schools: School[] = [];

// ── 헬퍼 함수 ──

export function getComplexBySlug(slug: string): Complex | undefined {
  return complexes.find((c) => c.slug === slug);
}

export function getComplexById(id: string): Complex | undefined {
  return complexes.find((c) => c.id === id);
}

export function getTransactionsByComplexId(complexId: string): Transaction[] {
  return transactions.filter((t) => t.complexId === complexId);
}

export function getMonthlyPriceStats(complexId: string): MonthlyPriceStat[] {
  // monthlyPriceStats는 complexId별로 필터링 필요 시 확장
  return monthlyPriceStats;
}

// =============================================================================
// 가격/숫자 포맷 유틸리티 (한국 부동산 특화)
// =============================================================================

/**
 * 만원 단위 가격을 한국식으로 포맷
 * @param priceInMan - 만원 단위 가격 (예: 250000 = 25억)
 * @returns 포맷된 문자열 (예: "25억", "18억 5,000만")
 */
export function formatPrice(priceInMan: number): string {
  if (priceInMan >= 10000) {
    const eok = Math.floor(priceInMan / 10000);
    const man = priceInMan % 10000;
    if (man === 0) {
      return `${eok}억`;
    }
    return `${eok}억 ${man.toLocaleString('ko-KR')}만`;
  }
  return `${priceInMan.toLocaleString('ko-KR')}만`;
}

/**
 * 만원 단위 가격을 짧은 형태로 포맷
 * @param priceInMan - 만원 단위 가격
 * @returns 짧은 포맷 (예: "25억", "18.5억")
 */
export function formatPriceShort(priceInMan: number): string {
  if (priceInMan >= 10000) {
    const eok = priceInMan / 10000;
    if (Number.isInteger(eok)) {
      return `${eok}억`;
    }
    return `${eok.toFixed(1)}억`;
  }
  if (priceInMan >= 1000) {
    return `${(priceInMan / 1000).toFixed(1)}천만`;
  }
  return `${priceInMan}만`;
}

/**
 * 가격 범위를 포맷
 * @param min - 최소 가격 (만원)
 * @param max - 최대 가격 (만원)
 * @returns 포맷된 범위 (예: "25억 ~ 35억")
 */
export function formatPriceRange(min: number, max: number): string {
  return `${formatPriceShort(min)} ~ ${formatPriceShort(max)}`;
}

/**
 * 전용면적(㎡)을 평으로 변환
 * @param sqm - 전용면적 (㎡)
 * @returns 평수 (소수점 1자리)
 */
export function sqmToPyeong(sqm: number): number {
  return Math.round(sqm * 0.3025 * 10) / 10;
}

/**
 * 전용면적을 포맷 (㎡ + 평)
 * @param sqm - 전용면적 (㎡)
 * @returns 포맷된 문자열 (예: "84.97㎡ (25.7평)")
 */
export function formatArea(sqm: number): string {
  return `${sqm}㎡ (${sqmToPyeong(sqm)}평)`;
}

/**
 * 면적대를 한글로 표시
 * @param areaBand - 면적대 코드
 * @returns 한글 면적대
 */
export function formatAreaBand(areaBand: 'lt60' | '60to85' | 'ge85'): string {
  switch (areaBand) {
    case 'lt60': return '소형 (60㎡ 미만)';
    case '60to85': return '중형 (60~85㎡)';
    case 'ge85': return '대형 (85㎡ 이상)';
  }
}

/**
 * 퍼센트를 포맷
 * @param value - 퍼센트 값 (예: 3.25 = +3.25%)
 * @returns 포맷된 문자열 (예: "+3.25%", "-1.50%")
 */
export function formatPercent(value: number | null): string {
  if (value === null || value === undefined) return '-';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * 날짜를 한국식으로 포맷
 * @param dateStr - ISO 날짜 문자열 (YYYY-MM-DD)
 * @returns 한국식 날짜 (예: "2026.02.15")
 */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * 월을 한국식으로 포맷
 * @param monthStr - 월 문자열 (YYYY-MM)
 * @returns 한국식 (예: "2026년 2월")
 */
export function formatMonth(monthStr: string): string {
  const [year, month] = monthStr.split('-');
  return `${year}년 ${parseInt(month)}월`;
}

/**
 * 거리를 포맷
 * @param meters - 미터 단위 거리
 * @returns 포맷된 거리 (예: "350m", "1.2km")
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

/**
 * 도보 시간 계산 (평균 보행 속도 4km/h = 67m/min)
 * @param meters - 미터 단위 거리
 * @returns 도보 시간 (예: "5분", "12분")
 */
export function formatWalkingTime(meters: number): string {
  const minutes = Math.ceil(meters / 67);
  return `${minutes}분`;
}

/**
 * 숫자를 한국식 콤마 포맷
 * @param num - 숫자
 * @returns 포맷된 문자열 (예: "1,234")
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('ko-KR');
}

/**
 * 건축년도를 "n년차"로 변환
 * @param buildYear - 건축년도
 * @returns 연차 문자열 (예: "11년차")
 */
export function formatBuildAge(buildYear: number): string {
  const age = new Date().getFullYear() - buildYear;
  if (age <= 0) return '신축';
  return `${age}년차`;
}

/**
 * 점수를 색상 클래스로 변환
 * @param score - 0-100 점수
 * @returns Tailwind 색상 클래스
 */
export function getScoreColor(score: number | null): string {
  if (score === null) return 'text-gray-400';
  if (score >= 80) return 'text-emerald-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-amber-600';
  return 'text-red-600';
}

/**
 * 모멘텀 값을 색상 클래스로 변환
 * @param momentum - 퍼센트 값
 * @returns Tailwind 색상 클래스
 */
export function getMomentumColor(momentum: number | null): string {
  if (momentum === null) return 'text-gray-400';
  if (momentum > 0) return 'text-red-600'; // 한국에서 상승 = 빨강
  if (momentum < 0) return 'text-blue-600'; // 하락 = 파랑
  return 'text-gray-600';
}

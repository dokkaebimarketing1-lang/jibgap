// =============================================================================
// 국토교통부 실거래가 API 래퍼
// =============================================================================
// API 키 발급 후 사용: https://www.data.go.kr/data/15126469/openapi.do
//
// 사용법:
//   const client = new MolitAPI(process.env.DATA_GO_KR_API_KEY!);
//   const transactions = await client.getAptTradeData('11680', '202602');
// =============================================================================

import { XMLParser } from 'fast-xml-parser';

const BASE_URL = 'http://apis.data.go.kr/1613000/RTMSDataSvcAptTradeDev/getRTMSDataSvcAptTradeDev';

/** 국토부 API 응답 아이템 */
export interface MolitTransaction {
  거래금액: string;    // "185,000" (만원, 쉼표 포함)
  거래유형: string;    // "직거래" | "중개거래"
  건축년도: string;    // "2015"
  년: string;          // "2024"
  월: string;          // "3"
  일: string;          // "15"
  도로명: string;
  법정동: string;      // "대치동"
  아파트: string;      // "래미안대치팰리스" (매칭 키)
  전용면적: string;    // "84.97"
  지번: string;
  지역코드: string;    // "11680" (법정동 5자리)
  층: string;          // "12"
  해제여부: string;    // "" or "O"
}

/** 파싱된 거래 데이터 */
export interface ParsedTransaction {
  aptName: string;
  bjdName: string;
  bjdCode: string;
  priceKrw: number;       // 만원 단위
  dealDate: string;       // YYYY-MM-DD
  areaSqm: number;
  floor: number;
  buildYear: number;
  jibun: string;
  dealType: string;
  isCancelled: boolean;
}

export class MolitAPI {
  private serviceKey: string;
  private parser: XMLParser;

  constructor(serviceKey: string) {
    this.serviceKey = serviceKey;
    this.parser = new XMLParser({
      ignoreAttributes: true,
      isArray: (tagName) => tagName === 'item',
    });
  }

  /**
   * 아파트 매매 실거래가 조회
   * @param lawdCd - 법정동코드 5자리 (예: 11680 = 강남구)
   * @param dealYmd - 거래년월 YYYYMM (예: 202602)
   * @param pageNo - 페이지 번호 (기본 1)
   * @param numOfRows - 페이지당 건수 (기본 1000, 최대 가능)
   */
  async getAptTradeData(
    lawdCd: string,
    dealYmd: string,
    pageNo: number = 1,
    numOfRows: number = 1000,
  ): Promise<ParsedTransaction[]> {
    const url = new URL(BASE_URL);
    url.searchParams.set('serviceKey', this.serviceKey);
    url.searchParams.set('LAWD_CD', lawdCd);
    url.searchParams.set('DEAL_YMD', dealYmd);
    url.searchParams.set('pageNo', String(pageNo));
    url.searchParams.set('numOfRows', String(numOfRows));

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`국토부 API 응답 오류: ${response.status} ${response.statusText}`);
    }

    const xmlText = await response.text();
    const parsed = this.parser.parse(xmlText);

    // 에러 체크
    const resultCode = parsed?.response?.header?.resultCode;
    if (resultCode !== '00') {
      const resultMsg = parsed?.response?.header?.resultMsg ?? 'Unknown error';
      throw new Error(`국토부 API 오류 (${resultCode}): ${resultMsg}`);
    }

    // 데이터 추출
    const items: MolitTransaction[] = parsed?.response?.body?.items?.item ?? [];
    if (!Array.isArray(items)) return [];

    return items
      .map((item) => this.parseTransaction(item))
      .filter((tx): tx is ParsedTransaction => tx !== null);
  }

  /**
   * 전체 데이터 조회 (페이지네이션 자동 처리)
   */
  async getAllAptTradeData(
    lawdCd: string,
    dealYmd: string,
  ): Promise<ParsedTransaction[]> {
    const allTransactions: ParsedTransaction[] = [];
    let pageNo = 1;
    const numOfRows = 1000;

    while (true) {
      const batch = await this.getAptTradeData(lawdCd, dealYmd, pageNo, numOfRows);
      allTransactions.push(...batch);

      // 더 이상 데이터 없으면 종료
      if (batch.length < numOfRows) break;
      pageNo++;

      // 안전장치: 최대 10페이지
      if (pageNo > 10) break;
    }

    return allTransactions;
  }

  /**
   * 여러 월의 데이터를 한번에 조회
   * @param lawdCd - 법정동코드
   * @param months - 조회할 월 배열 (예: ['202601', '202602'])
   * @param delayMs - API 호출 간 딜레이 (기본 200ms)
   */
  async getMultiMonthData(
    lawdCd: string,
    months: string[],
    delayMs: number = 200,
  ): Promise<ParsedTransaction[]> {
    const allTransactions: ParsedTransaction[] = [];

    for (const month of months) {
      const batch = await this.getAllAptTradeData(lawdCd, month);
      allTransactions.push(...batch);

      // Rate limiting
      if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    return allTransactions;
  }

  /** 원시 데이터를 파싱 */
  private parseTransaction(item: MolitTransaction): ParsedTransaction | null {
    try {
      const priceStr = item.거래금액?.replace(/,/g, '').trim();
      const price = parseInt(priceStr, 10);
      if (isNaN(price) || price <= 0) return null;

      const year = parseInt(item.년, 10);
      const month = parseInt(item.월, 10);
      const day = parseInt(item.일, 10);
      if (isNaN(year) || isNaN(month) || isNaN(day)) return null;

      const dealDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

      return {
        aptName: item.아파트?.trim() ?? '',
        bjdName: item.법정동?.trim() ?? '',
        bjdCode: item.지역코드?.trim() ?? '',
        priceKrw: price,
        dealDate,
        areaSqm: parseFloat(item.전용면적) || 0,
        floor: parseInt(item.층, 10) || 0,
        buildYear: parseInt(item.건축년도, 10) || 0,
        jibun: item.지번?.trim() ?? '',
        dealType: item.거래유형?.trim() ?? '',
        isCancelled: item.해제여부?.trim() === 'O',
      };
    } catch {
      return null;
    }
  }
}

// =============================================================================
// 유틸리티: 최근 N개월 YYYYMM 목록 생성
// =============================================================================

export function getRecentMonths(count: number): string[] {
  const months: string[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const yyyymm = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`;
    months.push(yyyymm);
  }

  return months;
}

// =============================================================================
// 이름 정규화 (국토부 ↔ K-APT 매칭용)
// =============================================================================

export function normalizeAptName(name: string): string {
  return name
    .replace(/\s+/g, '')      // 공백 제거
    .replace(/[()（）]/g, '') // 괄호 제거
    .replace(/아파트$/g, '')  // "아파트" 접미사 제거
    .toLowerCase();
}

/**
 * 중복 제거 키 생성 (같은 거래를 두 번 저장하지 않기 위해)
 */
export function createDedupeKey(tx: ParsedTransaction): string {
  const raw = `${tx.bjdCode}|${tx.aptName}|${tx.jibun}|${tx.dealDate}|${tx.areaSqm}|${tx.floor}|${tx.priceKrw}`;
  // 간단한 해시 (실제로는 crypto 사용 권장)
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    const char = raw.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return `molit_${Math.abs(hash).toString(36)}`;
}

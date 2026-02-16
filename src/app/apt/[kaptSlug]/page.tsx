import type { Metadata } from "next";
import { sampleComplex } from "@/components/apt/sample-data";
import { ComplexHeader } from "@/components/apt/complex-header";
import { MetricsCards } from "@/components/apt/metrics-cards";
import { PriceSummary } from "@/components/apt/price-summary";
import { PriceTrendChart } from "@/components/charts/price-trend-chart";
import { TransactionsTable } from "@/components/apt/transactions-table";
import { NearbyFacilities } from "@/components/apt/nearby-facilities";
import { LeadCta } from "@/components/apt/lead-cta";

type Props = {
  params: Promise<{ kaptSlug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kaptSlug } = await params;
  const name = sampleComplex.name;

  return {
    title: `${name} 시세·실거래가·학군 분석 | 집값`,
    description: `${name} 아파트 실거래가, 시세 추이, 가격 모멘텀, 학군 점수, 교통 분석을 한눈에 확인하세요. ${sampleComplex.sigungu} ${sampleComplex.dong} ${sampleComplex.buildYear}년 준공, ${sampleComplex.totalHouseholds.toLocaleString("ko-KR")}세대.`,
    openGraph: {
      title: `${name} - 실거래가 & 시세 분석 | 집값`,
      description: `${sampleComplex.sigungu} ${sampleComplex.dong} ${name}의 실거래가 추이, 학군, 교통 분석`,
    },
  };
}

export default async function AptDetailPage({ params }: Props) {
  const { kaptSlug } = await params;
  const data = sampleComplex;

  return (
    <div className="pb-16">
      {/* Header Section */}
      <section className="border-b border-gray-100 bg-white pb-8 pt-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ComplexHeader
            name={data.name}
            sigungu={data.sigungu}
            dong={data.dong}
            address={data.address}
            buildYear={data.buildYear}
            totalHouseholds={data.totalHouseholds}
            buildingCount={data.buildingCount}
            floorMax={data.floorMax}
            areaMin={data.areaMin}
            areaMax={data.areaMax}
          />
        </div>
      </section>

      {/* Metrics Cards */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MetricsCards
            momentum3m={data.momentum3m}
            schoolScore={data.schoolScore}
            stationPremium={data.stationPremium}
          />
        </div>
      </section>

      {/* Price Summary */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              시세 요약
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              가격 현황
            </h2>
          </div>
          <div className="mt-6">
            <PriceSummary
              currentPrice={data.currentPrice}
              highestPrice={data.highestPrice}
              lowestPrice={data.lowestPrice}
              annualTxCount={data.annualTxCount}
            />
          </div>
        </div>
      </section>

      {/* Price Trend Chart */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              시세 추이
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              최근 12개월 가격 변동
            </h2>
            <p className="mt-1 text-[13px] text-gray-400">
              평균 거래가, 최고/최저가 범위, 월별 거래량
            </p>
          </div>
          <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-4 sm:p-6">
            <PriceTrendChart data={data.monthlyStats} />
          </div>
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              실거래 내역
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              최근 거래
            </h2>
          </div>
          <div className="mt-6">
            <TransactionsTable transactions={data.recentTransactions} />
          </div>
        </div>
      </section>

      {/* Nearby Facilities */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              주변 인프라
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              교통 & 학군
            </h2>
          </div>
          <div className="mt-6">
            <NearbyFacilities
              subwayStations={data.subwayStations}
              schools={data.schools}
            />
          </div>
        </div>
      </section>

      {/* Lead CTA */}
      <section className="py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <LeadCta complexName={data.name} />
        </div>
      </section>
    </div>
  );
}

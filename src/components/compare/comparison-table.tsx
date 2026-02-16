"use client";

import { Building2, BarChart3, TreePine, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

interface ComparisonItem {
  label: string;
  valueA: string;
  valueB: string;
  winner?: "A" | "B" | null;
}

interface ComplexInfo {
  name: string;
  dong: string;
  slug: string;
}

const complexA: ComplexInfo = {
  name: "래미안대치팰리스",
  dong: "대치동",
  slug: "raemian-daechi-palace",
};

const complexB: ComplexInfo = {
  name: "아크로리버파크",
  dong: "반포동",
  slug: "acro-river-park",
};

const basicInfo: ComparisonItem[] = [
  { label: "소재지", valueA: "강남구 대치동", valueB: "서초구 반포동", winner: null },
  { label: "건축년도", valueA: "2015년", valueB: "2016년", winner: "B" },
  { label: "총 세대수", valueA: "1,608세대", valueB: "1,612세대", winner: "B" },
  { label: "동 수", valueA: "14개동", valueB: "11개동", winner: null },
  { label: "최고 층수", valueA: "35층", valueB: "38층", winner: "B" },
  { label: "주차 대수", valueA: "2,286대", valueB: "2,424대", winner: "B" },
  { label: "난방 방식", valueA: "지역난방", valueB: "지역난방", winner: null },
  { label: "시공사", valueA: "삼성물산", valueB: "대림산업", winner: null },
];

const priceInfo: ComparisonItem[] = [
  { label: "84㎡ 최근 거래가", valueA: "32.5억", valueB: "38.0억", winner: "B" },
  { label: "84㎡ 최고 거래가", valueA: "47.2억", valueB: "55.0억", winner: "B" },
  { label: "전용 면적 범위", valueA: "84~135㎡", valueB: "59~154㎡", winner: "B" },
  { label: "3개월 모멘텀", valueA: "+2.3%", valueB: "+3.5%", winner: "B" },
  { label: "12개월 모멘텀", valueA: "+5.8%", valueB: "+7.2%", winner: "B" },
  { label: "3개월 거래 건수", valueA: "12건", valueB: "9건", winner: "A" },
  { label: "변동성 (12개월)", valueA: "4.2%", valueB: "5.1%", winner: "A" },
  { label: "평당가 (84㎡ 기준)", valueA: "1.28억/평", valueB: "1.50억/평", winner: null },
];

const envInfo: ComparisonItem[] = [
  { label: "최근접 지하철", valueA: "대치역 (3호선)", valueB: "신반포역 (9호선)", winner: null },
  { label: "역 거리", valueA: "350m", valueB: "280m", winner: "B" },
  { label: "학군 점수", valueA: "92점", valueB: "85점", winner: "A" },
  { label: "초등학교", valueA: "대치초 (150m)", valueB: "반포초 (200m)", winner: "A" },
  { label: "중학교", valueA: "대청중 (300m)", valueB: "반포중 (350m)", winner: "A" },
  { label: "대형마트", valueA: "이마트 (500m)", valueB: "코스트코 (1.2km)", winner: "A" },
  { label: "종합병원", valueA: "삼성서울병원 (1.5km)", valueB: "서울성모병원 (800m)", winner: "B" },
  { label: "공원/녹지", valueA: "대치근린공원", valueB: "반포한강공원", winner: "B" },
];

function ComparisonRow({ item }: { item: ComparisonItem }) {
  return (
    <div className="grid grid-cols-3 items-center gap-2 px-4 py-3 text-[14px] sm:gap-4">
      <div className="text-[13px] font-medium text-gray-500">{item.label}</div>
      <div
        className={`text-center font-semibold ${
          item.winner === "A" ? "text-blue-600" : "text-gray-900"
        }`}
      >
        {item.valueA}
        {item.winner === "A" && (
          <CheckCircle className="ml-1 inline size-3.5 text-blue-500" />
        )}
      </div>
      <div
        className={`text-center font-semibold ${
          item.winner === "B" ? "text-blue-600" : "text-gray-900"
        }`}
      >
        {item.valueB}
        {item.winner === "B" && (
          <CheckCircle className="ml-1 inline size-3.5 text-blue-500" />
        )}
      </div>
    </div>
  );
}

export function ComparisonTable() {
  return (
    <div>
      {/* Two-column header */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div />
        {[complexA, complexB].map((c) => (
          <div
            key={c.slug}
            className="rounded-2xl border border-gray-200/60 bg-white p-4 text-center sm:p-5"
          >
            <h2 className="text-[15px] font-bold text-gray-900 sm:text-base">
              {c.name}
            </h2>
            <p className="mt-1 text-[13px] text-gray-400">강남구 {c.dong}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-6">
        <Tabs defaultValue="basic">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="basic" className="gap-1.5">
              <Building2 className="size-3.5" />
              기본 정보
            </TabsTrigger>
            <TabsTrigger value="price" className="gap-1.5">
              <BarChart3 className="size-3.5" />
              가격 분석
            </TabsTrigger>
            <TabsTrigger value="env" className="gap-1.5">
              <TreePine className="size-3.5" />
              주변 환경
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200/60 bg-white">
            <TabsContent value="basic" className="m-0">
              <div className="divide-y divide-gray-100">
                {basicInfo.map((item) => (
                  <ComparisonRow key={item.label} item={item} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="price" className="m-0">
              <div className="divide-y divide-gray-100">
                {priceInfo.map((item) => (
                  <ComparisonRow key={item.label} item={item} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="env" className="m-0">
              <div className="divide-y divide-gray-100">
                {envInfo.map((item) => (
                  <ComparisonRow key={item.label} item={item} />
                ))}
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center gap-2 text-[12px] text-gray-400">
        <CheckCircle className="size-3.5 text-blue-500" />
        <span>파란색 표시는 해당 항목에서 우위인 단지입니다.</span>
      </div>
    </div>
  );
}

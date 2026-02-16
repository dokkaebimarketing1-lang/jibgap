import type { Metadata } from "next";
import { Building2, BarChart3, ArrowLeftRight } from "lucide-react";
import { ComplexCard } from "@/components/region/complex-card";
import { SearchFilter } from "@/components/region/search-filter";

export const metadata: Metadata = {
  title: "강남구 아파트 | 집값",
  description:
    "강남구 주요 아파트 단지 목록 - 실거래가, 시세 추이, 학군, 교통 정보를 한눈에 확인하세요.",
};

const complexes = [
  {
    name: "래미안대치팰리스",
    dong: "대치동",
    slug: "raemian-daechi-palace",
    buildYear: 2015,
    priceRange: "28.5억 ~ 47.2억",
    momentum: +2.3,
    area: "84~135㎡",
  },
  {
    name: "타워팰리스",
    dong: "도곡동",
    slug: "tower-palace",
    buildYear: 2002,
    priceRange: "19.8억 ~ 62.0억",
    momentum: +1.1,
    area: "84~244㎡",
  },
  {
    name: "아크로리버파크",
    dong: "반포동",
    slug: "acro-river-park",
    buildYear: 2016,
    priceRange: "33.0억 ~ 55.0억",
    momentum: +3.5,
    area: "59~154㎡",
  },
  {
    name: "은마아파트",
    dong: "대치동",
    slug: "eunma-apt",
    buildYear: 1979,
    priceRange: "22.0억 ~ 28.5억",
    momentum: -1.5,
    area: "76~115㎡",
  },
  {
    name: "도곡렉슬",
    dong: "도곡동",
    slug: "dogok-rexle",
    buildYear: 2004,
    priceRange: "18.0억 ~ 27.3억",
    momentum: +0.8,
    area: "59~176㎡",
  },
  {
    name: "개포자이프레지던스",
    dong: "개포동",
    slug: "gaepo-xi-presidents",
    buildYear: 2021,
    priceRange: "24.5억 ~ 35.0억",
    momentum: +2.1,
    area: "59~120㎡",
  },
  {
    name: "삼성래미안",
    dong: "삼성동",
    slug: "samsung-raemian",
    buildYear: 2009,
    priceRange: "20.0억 ~ 31.5억",
    momentum: +1.8,
    area: "59~115㎡",
  },
  {
    name: "반포자이",
    dong: "반포동",
    slug: "banpo-xi",
    buildYear: 2009,
    priceRange: "25.0억 ~ 42.0억",
    momentum: +2.7,
    area: "59~163㎡",
  },
  {
    name: "대치아이파크",
    dong: "대치동",
    slug: "daechi-ipark",
    buildYear: 2008,
    priceRange: "19.5억 ~ 30.0억",
    momentum: +1.2,
    area: "59~142㎡",
  },
  {
    name: "청담자이",
    dong: "청담동",
    slug: "cheongdam-xi",
    buildYear: 2011,
    priceRange: "27.0억 ~ 43.5억",
    momentum: +1.9,
    area: "84~190㎡",
  },
  {
    name: "압구정현대",
    dong: "압구정동",
    slug: "apgujeong-hyundai",
    buildYear: 1982,
    priceRange: "32.0억 ~ 72.0억",
    momentum: -0.5,
    area: "96~249㎡",
  },
  {
    name: "개포주공1단지",
    dong: "개포동",
    slug: "gaepo-jugong-1",
    buildYear: 1982,
    priceRange: "17.5억 ~ 23.0억",
    momentum: +0.3,
    area: "51~72㎡",
  },
];

const stats = [
  { icon: Building2, value: "35개", label: "단지" },
  { icon: BarChart3, value: "32.5억", label: "평균" },
  { icon: ArrowLeftRight, value: "월 45건", label: "거래" },
];

export default function GangnamGuPage() {
  return (
    <div className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Hero */}
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
            지역 분석
          </p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            강남구 아파트
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-500">
            강남구 주요 아파트 단지의 실거래가, 시세 추이를 한눈에 확인하세요.
          </p>

          {/* Stats */}
          <div className="mt-5 flex items-center gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-blue-50">
                  <stat.icon className="size-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-gray-900">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-gray-400">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mt-8 sm:mt-10">
          <SearchFilter />
        </div>

        {/* Complex Cards Grid */}
        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {complexes.map((complex) => (
            <ComplexCard key={complex.slug} {...complex} />
          ))}
        </div>
      </div>
    </div>
  );
}

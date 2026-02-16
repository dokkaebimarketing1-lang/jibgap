import Link from "next/link";
import { ArrowRight, MapPin, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const complexes = [
  {
    name: "래미안대치팰리스",
    dong: "대치동",
    slug: "raemian-daechi-palace",
    priceRange: "28.5억 ~ 47.2억",
    momentum: +2.3,
  },
  {
    name: "타워팰리스",
    dong: "도곡동",
    slug: "tower-palace",
    priceRange: "19.8억 ~ 62.0억",
    momentum: +1.1,
  },
  {
    name: "아크로리버파크",
    dong: "반포동",
    slug: "acro-river-park",
    priceRange: "33.0억 ~ 55.0억",
    momentum: +3.5,
  },
  {
    name: "은마아파트",
    dong: "대치동",
    slug: "eunma-apt",
    priceRange: "22.0억 ~ 28.5억",
    momentum: -1.5,
  },
  {
    name: "도곡렉슬",
    dong: "도곡동",
    slug: "dogok-rexle",
    priceRange: "18.0억 ~ 27.3억",
    momentum: +0.8,
  },
  {
    name: "개포자이프레지던스",
    dong: "개포동",
    slug: "gaepo-xi-presidents",
    priceRange: "24.5억 ~ 35.0억",
    momentum: +2.1,
  },
];

export function PopularComplexes() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              인기 단지
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              강남구 인기 단지
            </h2>
          </div>
          <Link
            href="/region/gangnam-gu"
            className="hidden items-center gap-1 text-[14px] font-medium text-blue-600 transition-colors hover:text-blue-700 sm:inline-flex"
          >
            전체 단지 보기
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Complex Cards Grid */}
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {complexes.map((complex) => {
            const isPositive = complex.momentum >= 0;
            return (
              <Link
                key={complex.slug}
                href={`/apt/${complex.slug}`}
                className="group rounded-2xl border border-gray-200/60 bg-white p-5 transition-all hover:border-blue-200/60 hover:shadow-lg hover:shadow-blue-900/[0.04] sm:p-6"
              >
                {/* Top: Name + Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[15px] font-bold text-gray-900 group-hover:text-blue-700 sm:text-base">
                      {complex.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-1 text-[13px] text-gray-400">
                      <MapPin className="size-3.5" />
                      <span>강남구 {complex.dong}</span>
                    </div>
                  </div>
                  <Badge
                    className={
                      isPositive
                        ? "shrink-0 border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "shrink-0 border-red-200 bg-red-50 text-red-700"
                    }
                  >
                    {isPositive ? (
                      <TrendingUp className="size-3" />
                    ) : (
                      <TrendingDown className="size-3" />
                    )}
                    {isPositive ? "+" : ""}
                    {complex.momentum}%
                  </Badge>
                </div>

                {/* Price Range */}
                <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2.5 group-hover:bg-blue-50/50">
                  <p className="text-[11px] font-medium text-gray-400">
                    최근 거래가
                  </p>
                  <p className="mt-0.5 text-[14px] font-bold text-gray-900">
                    {complex.priceRange}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile link */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/region/gangnam-gu"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-blue-600"
          >
            전체 단지 보기
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

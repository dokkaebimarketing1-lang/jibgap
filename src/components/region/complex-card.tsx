import Link from "next/link";
import { MapPin, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ComplexCardProps {
  name: string;
  dong: string;
  slug: string;
  buildYear: number;
  priceRange: string;
  momentum: number;
  area: string;
}

export function ComplexCard({
  name,
  dong,
  slug,
  buildYear,
  priceRange,
  momentum,
  area,
}: ComplexCardProps) {
  const isPositive = momentum >= 0;
  const currentYear = new Date().getFullYear();
  const age = currentYear - buildYear;

  return (
    <Link
      href={`/apt/${slug}`}
      className="group rounded-2xl border border-gray-200/60 bg-white p-5 transition-all hover:border-blue-200/60 hover:shadow-lg hover:shadow-blue-900/[0.04] sm:p-6"
    >
      {/* Top: Name + Momentum Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-bold text-gray-900 group-hover:text-blue-700 sm:text-base">
            {name}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-[13px] text-gray-400">
            <MapPin className="size-3.5 shrink-0" />
            <span>강남구 {dong}</span>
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
          {momentum}%
        </Badge>
      </div>

      {/* Year Badge + Area */}
      <div className="mt-3 flex items-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-2 py-0.5 text-[12px] font-medium text-gray-600">
          <Calendar className="size-3" />
          {buildYear}년 ({age <= 0 ? "신축" : `${age}년차`})
        </div>
        <span className="text-[12px] text-gray-400">{area}</span>
      </div>

      {/* Price Range */}
      <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2.5 group-hover:bg-blue-50/50">
        <p className="text-[11px] font-medium text-gray-400">최근 거래가</p>
        <p className="mt-0.5 text-[14px] font-bold text-gray-900">
          {priceRange}
        </p>
      </div>
    </Link>
  );
}

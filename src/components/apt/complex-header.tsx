import Link from "next/link";
import { ChevronRight, MapPin, Calendar, Building2, Maximize2 } from "lucide-react";

interface ComplexHeaderProps {
  name: string;
  sigungu: string;
  dong: string;
  address: string;
  buildYear: number;
  totalHouseholds: number;
  buildingCount: number;
  floorMax: number;
  areaMin: number;
  areaMax: number;
}

function sqmToPyeong(sqm: number): number {
  return Math.round(sqm * 0.3025 * 10) / 10;
}

export function ComplexHeader({
  name,
  sigungu,
  dong,
  address,
  buildYear,
  totalHouseholds,
  buildingCount,
  floorMax,
  areaMin,
  areaMax,
}: ComplexHeaderProps) {
  const age = new Date().getFullYear() - buildYear;

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-[13px] text-gray-400">
        <Link href="/" className="transition-colors hover:text-blue-600">
          홈
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/region/gangnam-gu`} className="transition-colors hover:text-blue-600">
          {sigungu}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="font-medium text-gray-700">{name}</span>
      </nav>

      {/* Title Block */}
      <div className="mt-5">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          {name}
        </h1>
        <div className="mt-2.5 flex items-center gap-1.5 text-[14px] text-gray-500">
          <MapPin className="size-4 shrink-0 text-gray-400" />
          <span>{address}</span>
        </div>
      </div>

      {/* Meta pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5 text-[13px] text-gray-600">
          <Calendar className="size-3.5 text-gray-400" />
          <span>{buildYear}년 ({age <= 0 ? "신축" : `${age}년차`})</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5 text-[13px] text-gray-600">
          <Building2 className="size-3.5 text-gray-400" />
          <span>{totalHouseholds.toLocaleString("ko-KR")}세대 / {buildingCount}개동 / 최고 {floorMax}층</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-gray-50 px-3 py-1.5 text-[13px] text-gray-600">
          <Maximize2 className="size-3.5 text-gray-400" />
          <span>{areaMin}㎡ ~ {areaMax}㎡ ({sqmToPyeong(areaMin)}평 ~ {sqmToPyeong(areaMax)}평)</span>
        </div>
      </div>
    </div>
  );
}

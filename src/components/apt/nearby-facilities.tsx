import { TrainFront, GraduationCap, Footprints } from "lucide-react";
import { formatDistance, formatWalkingTime } from "@/lib/format";
import type {
  SampleSubwayStation,
  SampleSchool,
} from "@/components/apt/sample-data";

interface NearbyFacilitiesProps {
  subwayStations: SampleSubwayStation[];
  schools: SampleSchool[];
}

const schoolTypeLabel: Record<string, string> = {
  elementary: "초등학교",
  middle: "중학교",
  high: "고등학교",
};

const schoolTypeBadgeClass: Record<string, string> = {
  elementary: "bg-green-50 text-green-700",
  middle: "bg-blue-50 text-blue-700",
  high: "bg-violet-50 text-violet-700",
};

export function NearbyFacilities({
  subwayStations,
  schools,
}: NearbyFacilitiesProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {/* Subway */}
      <div className="rounded-2xl border border-gray-100 p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <TrainFront className="size-4.5" />
          </div>
          <h3 className="text-[15px] font-bold text-gray-900">지하철</h3>
        </div>
        <div className="mt-4 space-y-3">
          {subwayStations.map((station) => (
            <div
              key={station.name}
              className="flex items-center justify-between rounded-xl bg-gray-50/70 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                  {station.line.replace(/[^0-9]/g, "") || station.line.charAt(0)}
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-gray-800">
                    {station.name}
                  </p>
                  <p className="text-[12px] text-gray-400">{station.line}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[14px] font-bold text-gray-700">
                  {formatDistance(station.distanceM)}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-gray-400">
                  <Footprints className="size-3" />
                  도보 {formatWalkingTime(station.distanceM)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schools */}
      <div className="rounded-2xl border border-gray-100 p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <GraduationCap className="size-4.5" />
          </div>
          <h3 className="text-[15px] font-bold text-gray-900">학교</h3>
        </div>
        <div className="mt-4 space-y-3">
          {schools.map((school) => (
            <div
              key={school.name}
              className="flex items-center justify-between rounded-xl bg-gray-50/70 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${schoolTypeBadgeClass[school.type]}`}
                >
                  {schoolTypeLabel[school.type]}
                </span>
                <p className="text-[14px] font-semibold text-gray-800">
                  {school.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[14px] font-bold text-gray-700">
                  {formatDistance(school.distanceM)}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-gray-400">
                  <Footprints className="size-3" />
                  도보 {formatWalkingTime(school.distanceM)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
